// eta daisyui babohar korechhi sir jodi kono somossa hoy ekbar warning diben 


const Navbar = () => {
    return (
        <div className="navbar bg-base-100 shadow-sm px-20">
            <div className="flex-1">
                <a className="btn btn-ghost text-xl">CS — Ticket System</a>
            </div>
            <div className="flex-none hidden md:block">
                <ul className="menu menu-horizontal px-1">
                    <li><a>Home</a></li>
                    <li><a>FAQ</a></li>
                    <li><a>Changelog</a></li>
                    <li><a>Blog</a></li>
                    <li><a>Download</a></li>
                    <li><a>Contact</a></li>
                    <button className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] px-4 rounded-sm text-white">+ New Ticket</button>
                </ul>
            </div>
        </div>
    );
};

export default Navbar;