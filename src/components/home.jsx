import "../styles/home.css"
export default function Home(){
    return(
        <section id="home">
            <div className="home-container">
                <div className="home-left">
                    <h1>Innovating <span>Future Aviation</span></h1>
                    <p>Fly tech builds modern aviation technology solutions designed to 
                        transform how the world travels.</p>
                     <div className="home-buttons">
                       <button className="primary-btn">Get Started</button> 
                       <button className="secondary-btn">Learn More</button>
                    </div>   

                </div>
                <div className="home-right">
                    <img src="https://images.unsplash.com/photo-1559268950-2d7ceb2efa3a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YWlycGxhbmV8ZW58MHx8MHx8fDA%3D" alt="" />
                </div>



            </div>
            

        </section>
    )
}