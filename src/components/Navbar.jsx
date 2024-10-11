import '../styles/Navbar.css'

function Navbar() {
    return (
        <nav>
            <main className="navbar">
                <div className="navbar-logo_burger">

                    <div className="div-logo">
                        <a href="#">
                            <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="193" height="98" viewBox="0 0 193 98">
                                <defs>
                                    <filter id="brume-black" x="0" y="0" width="193" height="98" filterUnits="userSpaceOnUse">
                                        <feOffset dy="3" input="SourceAlpha"/>
                                        <feGaussianBlur stdDeviation="3" result="blur"/>
                                        <feFlood floodOpacity="0.161"/>
                                        <feComposite operator="in" in2="blur"/>
                                        <feComposite in="SourceGraphic"/>
                                    </filter> 
                                </defs>         
                                <g id="brume-logo-black" transform="matrix(1, 0, 0, 1, 0, 0)" filter="url(#brume-black)">
                                    <text id="brume-2" data-name="brume" transform="translate(9 72)" fontSize="65" fontFamily="Impact">
                                        <tspan x="0" y="0">brume</tspan>
                                    </text>
                                </g>     
                            </svg> 
                        </a>

                        <a href="#">
                            <svg className="brume-logo-white" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="193" height="98" viewBox="0 0 193 98">
                                <defs>
                                    <filter id="brume-white" x="0" y="0" width="193" height="98" filterUnits="userSpaceOnUse">
                                        <feOffset dy="3" input="SourceAlpha" />
                                        <feFlood floodOpacity="0.161" />
                                        <feComposite operator="in" in2="blur" />
                                        <feComposite in="SourceGraphic" />
                                    </filter>
                                </defs>  
                                <g id="brume-logo-white" fill="#fff" transform="matrix(1, 0, 0, 1, 0, 0)" filter="url(#brume-white)">
                                    <text id="brume-2" data-name="brume" transform="translate(9 72)" fontSize="65" fontFamily="Impact">
                                        <tspan x="0" y="0">brume</tspan>
                                    </text>
                                </g>
                            </svg>                        
                        </a>
                    </div>
                </div>
            </main> 
        </nav>
    );
}

export default Navbar
