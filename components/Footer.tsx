export default function Footer() {
  return (
    <footer className="border-t border-gray-100 mt-20">
      <div className="section py-10 text-sm text-gray-600">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="font-semibold text-gray-900">IIFS — Indian Institute of Future Skills</p>
          <p>© {new Date().getFullYear()} IIFS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
