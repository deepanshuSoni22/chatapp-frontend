export function LoadingScreen() {
    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center">
            <div className="text-center">
                <div
                    className="spinner-border"
                    role="status"
                />
                <p className="mt-3 mb-0">
                    Loading...
                </p>
            </div>
        </div>
    );
}
