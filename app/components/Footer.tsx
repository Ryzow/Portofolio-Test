import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contact" className="bg-slate-800 border-t border-slate-700">
      <div className="container-custom py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Lets Work Together
            </h3>
            <p className="text-slate-400 mb-4">
              Interested in working together? Im always open to discussing 
              new opportunities and creative ideas.
            </p>
            <div className="space-y-2">
              <p className="text-slate-300">
                Email: <span className="text-cyan-400">hello@sastradev.com</span>
              </p>
              <p className="text-slate-300">
                Location: <span className="text-cyan-400">Indonesia</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col sm:flex-row justify-between gap-6">
            <div>
              <h4 className="font-semibold mb-4 text-cyan-400">Quick Links</h4>
              <div className="space-y-2">
                <Link href="#home" className="block text-slate-400 hover:text-cyan-400 transition-colors">
                  Home
                </Link>
                <Link href="#projects" className="block text-slate-400 hover:text-cyan-400 transition-colors">
                  Projects
                </Link>
                <Link href="#blog" className="block text-slate-400 hover:text-cyan-400 transition-colors">
                  Blog
                </Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-cyan-400">Connect</h4>
              <div className="space-y-2">
                <a href="#" className="block text-slate-400 hover:text-cyan-400 transition-colors">
                  LinkedIn
                </a>
                <a href="#" className="block text-slate-400 hover:text-cyan-400 transition-colors">
                  GitHub
                </a>
                <a href="#" className="block text-slate-400 hover:text-cyan-400 transition-colors">
                  Twitter
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-500">
          <p>&copy; {currentYear} M. Sastra Abdi Mubaroq. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}