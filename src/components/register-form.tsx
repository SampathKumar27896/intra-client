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
import useSWRMutation from 'swr/mutation';
import fetcher from '../app/api/fetcher';
import { Formik } from 'formik';
import { useRouter } from 'next/navigation';
import { TypeRegisterForm } from '@/app/types'
import Image from 'next/image';
export function RegisterForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();
  const { trigger } = useSWRMutation('register', fetcher);
  const handleRegisterSubmit = async(values: TypeRegisterForm) => {
    const result = await trigger(values);
    if(result)
      router.push('/login')

  }
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
         <div className="flex flex-row w-full p-4">
            <Image src="/login.png" height={100} width={100} alt='login' className="size-24 shrink-0 rounded-full object-cover sm:size-20 md:size-[100px] border-1 border-solid border-gray-200"/>
        
        <CardHeader className="min-w-0 flex-1 px-4 sm:pt-4">
          <CardTitle>Create your account</CardTitle>
          <CardDescription>
            Join with me and enter into my musical journey
          </CardDescription>
        </CardHeader>
          </div>
        <CardContent>
          <Formik
            initialValues={{ userName: '', email: '', password: '' , retypePassword: ''}}
            validate={values => {
              const errors: Partial<TypeRegisterForm> = {};
              if (!values.email) {
                errors['email'] = 'Required';
              } else if (
                !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
              ) {
                errors['email'] = 'Invalid email address';
              }
              return errors;
            }}
            onSubmit={(values) => {
              handleRegisterSubmit(values)
            }}
          >
            {({
         values,
         errors,
         handleChange,
         handleBlur,
         handleSubmit,
         /* and other goodies */
       }) => (
            <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
             <div className="grid gap-3">
              <Label htmlFor="userName">User name</Label>
                <Input
                  id="userName"
                  name="userName"
                  type="text"
                  placeholder="john"
                  value={values.userName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="email">Email {errors.email}</Label>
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
              <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
              </div>
              <div className="grid gap-3">
              <Label htmlFor="retypePassword">Retype Password</Label>
                <Input
                  id="retypePassword"
                  name="retypePassword"
                  type="password"
                  value={values.retypePassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
              </div>
              <div className="flex flex-col gap-3">
                <Button type="submit" className="w-full">
                 Submit
                </Button>
              </div>
            </div>
            </form>
            )}
            </Formik>
            <div className="mt-4 text-center text-sm">
              Already have an account?{" "}
              <a href="/login" className="underline underline-offset-4">
                Login
              </a>
            </div>
          
        </CardContent>
      </Card>
    </div>
  )
}
