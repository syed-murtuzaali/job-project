import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Register() {
    const [formData, setFormData] = useState({
         name: "",
  email: "",
  password: "",
  role: "",
    })
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 px-6">
      <div className="w-full max-w-md rounded-xl bg-gray-800 p-8 shadow-lg">
        <div className="text-center">
          <img
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=6366f1"
            alt="Logo"
            className="mx-auto h-12 w-12"
          />

          <h2 className="mt-4 text-3xl font-bold text-white">
            Create your account
          </h2>

          <p className="mt-2 text-gray-400">
            Register to continue
          </p>
        </div>

        <form className="mt-8 space-y-5">

          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-200">
              Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-md border border-gray-700 bg-gray-900 px-4 py-2 text-white outline-none focus:border-indigo-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-200">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-md border border-gray-700 bg-gray-900 px-4 py-2 text-white outline-none focus:border-indigo-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-200">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-md border border-gray-700 bg-gray-900 px-4 py-2 text-white outline-none focus:border-indigo-500"
            />
          </div>

          {/* Role */}
          <div>
            <label className="mb-3 block text-sm font-medium text-gray-200">
              Select Role
            </label>

            <div className="flex gap-6">
              <label className="flex items-center gap-2 text-white">
                <input type="radio" name="role" value="student" />
                Student
              </label>

              <label className="flex items-center gap-2 text-white">
                <input type="radio" name="role" value="recruiter" />
                Recruiter
              </label>
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full rounded-md bg-indigo-600 py-2 font-semibold text-white transition hover:bg-indigo-700"
          >
            Register
          </button>
        </form>

        <p className="mt-6 text-center text-gray-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-indigo-400 hover:text-indigo-300"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}