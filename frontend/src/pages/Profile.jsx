import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Profile() {
  const user = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("user") || "null") : null;
  const role = typeof window !== "undefined" ? localStorage.getItem("role") : null;

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#F1EEE3] px-6 py-10 md:px-10">
        <div className="mx-auto max-w-4xl rounded-sm border border-[#EDE7D9] bg-[#FBF9F2] p-10">
          <h1 className="text-3xl font-semibold text-[#211F1B]">Profile</h1>
          {!user ? (
            <p className="mt-4 text-[#55524A]">No profile information available. Please log in.</p>
          ) : (
            <div className="mt-6 space-y-4 text-[#55524A]">
              <p><span className="font-medium text-[#211F1B]">Name:</span> {user.name || "N/A"}</p>
              <p><span className="font-medium text-[#211F1B]">Email:</span> {user.email}</p>
              <p><span className="font-medium text-[#211F1B]">Role:</span> {role || "N/A"}</p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Profile;
