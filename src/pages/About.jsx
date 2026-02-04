function About() {
    return (
        <div>
            <h1>About US</h1>
            <h2>History</h2>
            <p>Founded in 2026, the Sports Warehoue is the go to hub for anything sports.</p>

            <hr />
            <h2>Team</h2>

            <div className="d-flex justify-content-center gap-4">
                <div className="card w-25">
                    <div className="card-body">
                        President
                        <p>Angel Heredia</p>
                        <p>Marine Corps Veteran and father of 1</p>
                    </div>
                </div>

                <div className="card w-25">
                    <div className="card-body">
                        Vice President
                        <p>John Smith</p>
                        <p>Former professional athlete and entrepenur</p>
                    </div>
                </div>
            </div>
            
        </div>
    )
}


export default About