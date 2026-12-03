export default function Navbar(){
    return (
        <nav className="navbar" aria-label="Main navigation">
            <a href="#home" className="brand">
                PK<span>.</span>
                </a>

            <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>
    );
}