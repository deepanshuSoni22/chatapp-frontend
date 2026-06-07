import { FormEvent, useState } from "react";

type MessageComposerProps = {
    disabled: boolean;
    onSend: (content: string) => Promise<void> | void;
};

export function MessageComposer({
    disabled,
    onSend
}: MessageComposerProps) {

    const [content, setContent] =
        useState("");

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {

        event.preventDefault();

        const trimmedContent =
            content.trim();

        if (!trimmedContent) {
            return;
        }

        await onSend(trimmedContent);
        setContent("");
    }

    return (
        <form
            className="border-top p-3 bg-body"
            onSubmit={handleSubmit}
        >
            <div className="input-group">
                <input
                    className="form-control"
                    placeholder="Type a message"
                    value={content}
                    onChange={(event) =>
                        setContent(
                            event.target.value
                        )
                    }
                    disabled={disabled}
                />
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={disabled}
                >
                    Send
                </button>
            </div>
        </form>
    );
}
