import { useState } from "react";
import { Shield, Github, Mail, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const SignUp = () => {
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSignUp = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            toast.success("Account created successfully!");
            navigate("/dashboard");
        }, 1200);
    };

    const handleOAuth = (provider: string) => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            toast.success(`Successfully authenticated with ${provider}`);
            navigate("/dashboard");
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-background flex flex-col justify-center relative overflow-hidden">
            {/* Background layers */}
            <div className="absolute inset-0 bg-gradient-radial opacity-30 pointer-events-none" />
            <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />

            <div className="container px-4 mx-auto relative z-10">
                <div className="max-w-md w-full mx-auto">
                    {/* Logo */}
                    <div className="flex justify-center mb-8">
                        <Link to="/" className="flex items-center gap-2">
                            <Shield className="h-8 w-8 text-primary animate-pulse-slow" />
                            <span className="text-2xl font-bold font-display tracking-tight text-foreground">
                                VibeAudit
                            </span>
                        </Link>
                    </div>

                    <div className="bg-card/40 backdrop-blur-xl border border-border/50 rounded-2xl p-8 shadow-2xl">
                        <div className="text-center mb-8">
                            <h1 className="text-2xl font-bold mb-2 text-foreground">Create an account</h1>
                            <p className="text-muted-foreground text-sm">
                                Join thousands of developers shipping secure AI code
                            </p>
                        </div>

                        <div className="space-y-4">
                            <Button
                                variant="outline"
                                className="w-full relative gap-2 h-11 bg-surface border-border/50 hover:bg-secondary/50 transition-all font-medium"
                                onClick={() => handleOAuth("GitHub")}
                                disabled={isLoading}
                            >
                                <Github className="w-5 h-5 absolute left-4" />
                                Continue with GitHub
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full relative gap-2 h-11 bg-surface border-border/50 hover:bg-secondary/50 transition-all font-medium"
                                onClick={() => handleOAuth("Google")}
                                disabled={isLoading}
                            >
                                <svg className="w-5 h-5 absolute left-4" viewBox="0 0 24 24">
                                    <path
                                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                        fill="#4285F4"
                                    />
                                    <path
                                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                        fill="#34A853"
                                    />
                                    <path
                                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                        fill="#FBBC05"
                                    />
                                    <path
                                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                        fill="#EA4335"
                                    />
                                </svg>
                                Continue with Google
                            </Button>
                        </div>

                        <div className="mt-6 mb-6 flex items-center">
                            <div className="flex-1 border-t border-border/50"></div>
                            <span className="px-3 text-xs text-muted-foreground bg-transparent">Or continue with email</span>
                            <div className="flex-1 border-t border-border/50"></div>
                        </div>

                        <form onSubmit={handleSignUp} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-muted-foreground text-xs font-mono uppercase">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="name@company.com"
                                    required
                                    className="bg-surface border-border/50 h-11 focus-visible:ring-primary/50"
                                    disabled={isLoading}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-muted-foreground text-xs font-mono uppercase">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    required
                                    className="bg-surface border-border/50 h-11 focus-visible:ring-primary/50"
                                    disabled={isLoading}
                                />
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-11 gap-2 mt-2 font-medium"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                    <>
                                        Create Account
                                        <ArrowRight className="h-4 w-4" />
                                    </>
                                )}
                            </Button>
                        </form>

                        <div className="mt-6 text-center text-sm text-muted-foreground">
                            Already have an account?{" "}
                            <Link to="/signin" className="text-primary hover:text-primary/80 font-medium transition-colors">
                                Sign in
                            </Link>
                        </div>
                    </div>

                    <p className="text-center text-xs text-muted-foreground/60 mt-8 max-w-xs mx-auto">
                        By clicking continue, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
