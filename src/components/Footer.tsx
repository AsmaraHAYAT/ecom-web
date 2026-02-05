export default function Footer() {
  return (
    <footer className="bg-purple-200 text-center py-4 mt-10">
      <p className="text-gray-800 text-sm">
        © {new Date().getFullYear()} My Blog Website. All rights reserved.
      </p>
    </footer>
  );
}
