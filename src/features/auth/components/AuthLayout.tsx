import { PropsWithChildren } from "react";

type AuthLayoutProps = PropsWithChildren & {
    title: string;
    subtitle: string;
};

export function AuthLayout({
    title,
    subtitle,
    children
}: AuthLayoutProps) {
    return (
        <div className="min-vh-100 d-flex align-items-center bg-body-tertiary py-4">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-sm-10 col-md-8 col-lg-5">
                        <div className="card shadow-sm">
                            <div className="card-body p-4">
                                <h1 className="h3 mb-2">
                                    {title}
                                </h1>
                                <p className="text-body-secondary mb-4">
                                    {subtitle}
                                </p>
                                {children}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
