function AuthLayout({ title, children }) {
  return (
    <div className="min-h-screen bg-linear-to-r from-blue-50 to-indigo-100 flex justify-center items-center p-5">

      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md p-8">

        <h1 className="text-3xl font-bold text-center text-slate-900 mb-8">
          {title}
        </h1>

        {children}
      </div>
    </div>
  );
}

export default AuthLayout;