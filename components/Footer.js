export function Footer () {
    return (
        <footer className="bg-[#0B1D2A] border-t border-gray-800/50">
            <div className="flex flex-col md:flex-row items-center gap-2 px-6 py-5 max-w-7xl mx-auto">
                <div className="flex items-center gap-2">
                    <span className="text-gray-400 text-sm">© 2026</span>
                    <div>
                        <span className="text-orange-500 font-medium">Sikhenu</span>
                        <span className="text-gray-400 text-sm">.</span>
                    </div>
                </div>
                <p className="text-gray-400 text-xs md:text-sm text-center">
                Built by Agiesikhenu Isah. All rights reserved.
                </p>
            </div>
        </footer>
    )
}