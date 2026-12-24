import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Formik } from 'formik';
import { useRouter } from 'next/navigation';
import useSWRMutation from 'swr/mutation';
import fetcher from '../app/api/fetcher';
import { TypeLoginForm, TypeLoginResponse } from '@/app/types';
import Image from 'next/image'

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { trigger } = useSWRMutation<
    TypeLoginResponse, 
    unknown,                
    string,                
    TypeLoginForm
  >('login', fetcher);
  const router = useRouter();
  const handleLoginSubmit = async(values: TypeLoginForm) => {
    
    const result = await trigger(values);
    if(result.status)
      router.push('/home')

  }
  return (
    
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card> 
        <div className="flex flex-row w-full p-4">
            <Image src="/login.png" height={100} width={100} alt='login' className="size-24 shrink-0 rounded-full object-cover sm:size-20 md:size-[100px] border-1 border-solid border-gray-200"/>
        
        <CardHeader className="min-w-0 flex-1 px-4 sm:pt-4">
          <CardTitle>Welcome back</CardTitle>
          <CardDescription>
            Login back to continue your musical journey
          </CardDescription>
        </CardHeader>
          </div>
        <CardContent>
        <Formik
                    initialValues={{ email: '', password: ''}}
                    validate={values => {
                      const errors: Partial<TypeLoginForm> = {};
                      if (!values.email) {
                        errors.email = 'Required';
                      } else if (
                        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
                      ) {
                        errors.email = 'Invalid email address';
                      }
                      return errors;
                    }}
                    onSubmit={(values) => {
                      console.log(values)
                      handleLoginSubmit(values)
                    }}
                  >
                    {({
                 values,
                 handleChange,
                 handleBlur,
                 handleSubmit,
                 /* and other goodies */
               }) => (
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
              </div>
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input id="password" type="password" name="password"
                value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                required />
              </div>
              <div className="flex flex-col gap-3">
                <Button type="submit" className="w-full">
                  Login
                </Button>
              </div>
            </div>
            <div className="mt-4 text-center text-sm">
              Don&apos;t have an account?{" "}
              <a href="/register" className="underline underline-offset-4">
                Sign up
              </a>
            </div>
          </form>
          )}
        </Formik>
        </CardContent>
      </Card>
    </div>
  )
}
