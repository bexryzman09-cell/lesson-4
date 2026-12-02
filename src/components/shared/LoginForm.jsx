import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, UserPlus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Cookies from 'js-cookie'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { toast } from 'sonner'
import { useLoginFunc } from '@/hooks/useLoginFunc'


function LoginForm() {
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const emailRef = useRef();
    const passwordRef=useRef();


    const navigate = useNavigate();

    const { mutate, isPending, isError, data, isSuccess, error } = useLoginFunc()

    const handleSubmit = (e) => {
        e.preventDefault();
        if (emailRef.current.value && passwordRef.current.value) {
            mutate({
                email: emailRef.current.value,
                password: passwordRef.current.value,

            })
        }
        if (isPending) {
            setIsLoading(true)
        }
        else {
            setIsLoading(false)
        }
        if (isSuccess) {
            Cookies.set("data", JSON.stringify(data), {
                expires: 1/24
            })
            console.log(data)
            toast.success("Successfully ")
            emailRef.current.value = "",
                passwordRef.current.value = ""
            navigate("/home")
        }
        if (isError) {
            toast.error(error.message)
        }

    }



    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
            <Card className="w-full max-w-md border-slate-200 shadow-lg">
                <CardHeader className="space-y-2 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                        <UserPlus size={24} />
                    </div>

                    <CardTitle className="text-2xl font-bold">
                        Create an account
                    </CardTitle>

                    <CardDescription>
                        Enter your information to create your account
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={(e) => handleSubmit(e)} className="space-y-5">


                        {/* Email */}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email address</Label>

                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="name@example.com"
                                ref={emailRef}
                                required
                            />
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>

                            <div className="relative">
                                <Input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Create a password"
                                    ref={passwordRef}
                                    className="pr-10"
                                    minLength={8}
                                    required
                                />

                                <button
                                    type="submit"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>

                            <p className="text-xs text-muted-foreground">
                                Password must contain at least 8 characters.
                            </p>
                        </div>

                        {/* Submit */}
                        <Button
                            type="submit"
                            className="w-full "
                            disabled={isPending}
                        >
                            {isLoading ? 'Creating account...' : 'Create account'}
                        </Button>

                        {/* Login link */}
                        <p className="text-center text-sm text-muted-foreground">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="font-semibold text-primary hover:underline"
                            >
                                Sign in
                            </Link>
                        </p>

                    </form>
                </CardContent>
            </Card>
        </div>
    )
}

export default LoginForm