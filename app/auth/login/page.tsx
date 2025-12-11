import SignInForm from '@/components/auth/SignInForm'
import Link from 'next/link'

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-red-800">
            Inicia sesion
          </h1>
        </div>

        <div className="bg-white shadow-xl rounded-lg p-8 border border-red-100">
          <SignInForm/>

          <p className="mt-6 text-center text-sm text-gray-500">
            ¿No tienes una cuenta?{' '}
            <Link href={'/auth/signup'} className="font-medium text-red-600 hover:text-red-500">
              Crear cuenta
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage