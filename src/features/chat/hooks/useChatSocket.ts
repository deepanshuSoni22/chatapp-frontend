import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";
import SockJS from "sockjs-client/dist/sockjs";
import {
    Client,
    IMessage
} from "@stomp/stompjs";
import { getStoredToken } from "../../../shared/api/authApi";
import { WS_URL } from "../../../shared/api/config";
import {
    MessageRequest,
    MessageResponse
} from "../../../shared/types/chat";

export type ConnectionStatus =
    | "connecting"
    | "connected"
    | "disconnected"
    | "failed";

export function useChatSocket(
    isEnabled: boolean,
    onMessage: (
        message: MessageResponse
    ) => void
) {

    const clientRef =
        useRef<Client | null>(
            null
        );
    const callbackRef =
        useRef(onMessage);
    const [status, setStatus] =
        useState<ConnectionStatus>(
            "disconnected"
        );

    useEffect(() => {
        callbackRef.current = onMessage;
    }, [onMessage]);

    useEffect(() => {

        if (!isEnabled) {
            return;
        }

        const token =
            getStoredToken();

        if (!token) {
            setStatus("disconnected");
            return;
        }

        const client =
            new Client({
                webSocketFactory: () =>
                    new SockJS(WS_URL),
                connectHeaders: {
                    Authorization:
                        `Bearer ${token}`
                },
                reconnectDelay: 0,
                debug: () => undefined
            });

        clientRef.current = client;
        setStatus("connecting");

        client.onConnect = () => {

            console.log(
                "[chat-socket] connected"
            );

            setStatus("connected");

            client.subscribe(
                "/user/queue/messages",
                (frame: IMessage) => {

                    const payload =
                        JSON.parse(
                            frame.body
                        ) as MessageResponse;

                    console.log(
                        "[chat-socket] incoming message",
                        payload
                    );

                    callbackRef.current(payload);
                }
            );
        };

        client.onStompError = (frame) => {
            console.error(
                "[chat-socket] stomp error",
                frame.headers,
                frame.body
            );
            setStatus("failed");
        };

        client.onWebSocketError = (event) => {
            console.error(
                "[chat-socket] websocket error",
                event
            );
            setStatus("failed");
        };

        client.activate();

        return () => {

            client.deactivate();
            clientRef.current = null;
            setStatus("disconnected");
        };
    }, [isEnabled]);

    const sendMessage = useCallback(
        (
            payload: MessageRequest
        ) => {

            const client =
                clientRef.current;

            if (!client || !client.connected) {
                throw new Error(
                    "Chat is not connected"
                );
            }

            client.publish({
                destination:
                    "/app/chat.send",
                body: JSON.stringify(
                    payload
                )
            });
        },
        []
    );

    return useMemo(
        () => ({
            status,
            sendMessage
        }),
        [sendMessage, status]
    );
}
