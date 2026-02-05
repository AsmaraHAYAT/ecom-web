export default function Contact() {
  return (
    <main className="min-h-screen bg-purple-100 flex flex-col items-center justify-center px-6">

      {/* Heading */}
      <h1 className="text-4xl font-bold text-black mb-10">
        Contact
      </h1>

      {/* Form */}
      <form className="w-full max-w-md space-y-6">

        {/* Name */}
        <input
          type="text"
          placeholder="Name"
          className="w-full p-4 rounded-lg border border-gray-300 focus:outline-none"
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          className="w-full p-4 rounded-lg border border-gray-300 focus:outline-none"
        />

        {/* Message */}
        <textarea
          placeholder="Message"
          rows={4}
          className="w-full p-4 rounded-lg border border-gray-300 focus:outline-none"
        />

        {/* Button */}
        <button className="w-full bg-pink-400 text-black font-semibold py-3 rounded-lg">
          Send Message
        </button>

      </form>
    </main>
  );
}
