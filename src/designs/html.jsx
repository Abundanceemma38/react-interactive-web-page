import React from 'react'
import showcasesvg from '../assets/showcase.svg'
import './htmlCss.css'
import fundamentalsvg from '../assets/fundamentals.svg'
import reactsvg from '../assets/react.svg'

// React example (not for index.html)
import { useEffect, useRef } from 'react';
// import mapboxgl from 'mapbox-gl';

const html = () => {

    const mapContainer = useRef(null);

    useEffect(() => {
        const map = new mapboxgl.Map({
            container: mapContainer.current,
            style: 'mapbox://styles/mapbox/streets-v12',
            center: [-71.060982, 42.35725],
            zoom: 18,
        });
        return () => map.remove();
    }, []);
    return (

        <>
            <nav className="navbar navbar-expand-lg bg-dark navbar-dark py-4 fixed-top">
                <div className="container">
                    <a href="#" className="navbar-brand">Frontend Bootcamp</a>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navmenu">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navmenu">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <a href="#learn" className="nav-link">What you will learn</a>
                            </li>
                            <li className="nav-item">
                                <a href="#Questions" className="nav-link">Questions</a>
                            </li>
                            <li className="nav-item">
                                <a href="#Instructors" className="nav-link">Instructors</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
            {/* showcase */}

            <section className="bg-dark text-light p-5 text-center p-lg-0 pt-lg-5 text-sm-start">
                <div className="container">
                    <div className='d-sm-flex align-items-center justify-content-between'>
                        <div>
                            <h1>
                                become <span className="text-warning">a web developer</span>
                            </h1>
                            <p className="lead my-4">
                                we focus on Teaching our students the fundamentals of the latest and the greatest technology to prepare them for their first tech roles

                            </p>


                        </div>
                        <img className='img-fluid w-50 d-none d-sm-block' src={showcasesvg} alt="React Logo" />


                    </div>

                </div>
            </section>
            {/* News lettter */}
            <section className="bg-primary text-light p-5">
                <div className="container">
                    <div className="d-md-flex justify-content-between align-items-center">
                        <h3 className="mb-3 mb-md-0">
                            Sign Up For Our Newsletter
                        </h3>


                        <div className="input-group news-input">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter Email"
                            />
                            <button className="btn btn-dark btn-lg" type="button" >Button</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* boxes */}

            <section className='p-5'>
                <div className="container text-center ">
                    <div className="row g-4">
                        <div className="col-md">
                            <div className="card bg-dark text-light">
                                <div className="card-body text-center">
                                    <h1 className='mb-3'><i className="bi bi-laptop">

                                    </i></h1>
                                </div>
                                <h3 className="card-title mb-3">
                                    Virtual
                                </h3>
                                <p className="card-text">
                                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Et nulla quisquam voluptatum natus amet unde!
                                </p>

                                <a href="#" className="btn btn-primary">Read More</a>


                            </div>
                        </div>

                        <div className="col-md">
                            <div className="card bg-secondary text-light">
                                <div className="card-body text-center">
                                    <h1 className='mb-3'><i className="bi bi-person-square">

                                    </i></h1>
                                </div>
                                <h3 className="card-title mb-3">
                                    Hybrid
                                </h3>
                                <p className="card-text">
                                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Et nulla quisquam voluptatum natus amet unde!
                                </p>

                                <a href="#" className="btn btn-dark">Read More</a>


                            </div>
                        </div>
                        <div className="col-md">
                            <div className="card bg-dark text-light">
                                <div className="card-body text-center">
                                    <h1 className='mb-3'><i className="bi bi-people">

                                    </i></h1>
                                </div>
                                <h3 className="card-title mb-3">
                                    In person
                                </h3>
                                <p className="card-text">
                                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Et nulla quisquam voluptatum natus amet unde!
                                </p>

                                <a href="#" className="btn btn-primary">Read More</a>
                            </div>
                        </div>
                    </div>
                </div>

            </section>

            {/* Learn Sections */}
            <section id='learn' className='p-5'>
                <div className="container">
                    <div className="row align-items-center justify-content-between">
                        <div className="col-md">
                            <img className='img-fluid' src={fundamentalsvg} alt="fundamentals/svg" />
                        </div>

                        <div className="col-md p-5">
                            <h2>
                                Learn The Fundamentals
                            </h2>
                            <p className='Lead'>
                                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum ratione, cupiditate rem ducimus neque quis!

                            </p>
                            <p>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde ratione fuga beatae, tempora reprehenderit labore sequi autem nam et sapiente molestiae quas maiores tempore veniam repudiandae aut officia quos quibusdam.
                            </p>

                            <a href="" className="btn btn-light mt-3">
                                <i className="bi bi-chevron-right">
                                    read more

                                </i>
                            </a>

                        </div>

                    </div>

                </div>

            </section>



            <section id='learn' className='p-5 bg-dark text-light'>
                <div className="container">
                    <div className="row align-items-center justify-content-between">

                        <div className="col-md p-5">
                            <h2>
                                Learn React
                            </h2>
                            <p className='Lead'>
                                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum ratione, cupiditate rem ducimus neque quis!

                            </p>
                            <p>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde ratione fuga beatae, tempora reprehenderit labore sequi autem nam et sapiente molestiae quas maiores tempore veniam repudiandae aut officia quos quibusdam.
                            </p>

                            <a href="" className="btn btn-light mt-3">
                                <i className="bi bi-chevron-right">
                                    read more

                                </i>
                            </a>

                        </div>

                        <div className="col-md">
                            <img className='img-fluid' src={reactsvg} alt="fundamentals/svg" />
                        </div>


                    </div>

                </div>

            </section>


            {/* Question Accordion */}

            <section id='questions' className="p-5">
                <div className="container">
                    <h2 className="text-center mb-4">
                        Frequently Asked Questions
                    </h2>
                    {/* item one */}
                    <div className="accordion accordion-flush" id="questions">
                        <div className="accordion-item">
                            <h2 className="accordion-header" id="flush-headingOne">
                                <button className="accordion-button collapsed" type="button"
                                    data-bs-toggle="collapse" data-bs-target="#flush-collapseOne"
                                    aria-expanded="false" aria-controls="flush-collapseOne">
                                    Where exactly are you located?
                                </button>
                            </h2>
                            <div id="flush-collapseOne" className="accordion-collapse collapse"
                                aria-labelledby="flush-headingOne" data-bs-parent="#questions">
                                <div className="accordion-body">
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos, iusto tenetur accusantium tempore in dolorem similique sed quia animi corporis molestias labore sapiente provident explicabo mollitia nihil voluptates blanditiis fuga saepe quidem. Voluptatibus cumque officia qui ex quas temporibus quasi obcaecati ullam rem provident aliquid corrupti, eveniet dolorem quos suscipit!
                                </div>
                            </div>
                        </div>

                        {/* item Two */}
                        <div className="accordion-item">
                            <h2 className="accordion-header" id="flush-headingTwo">
                                <button className="accordion-button collapsed" type="button"
                                    data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo"
                                    aria-expanded="false" aria-controls="flush-collapseTwo">
                                    How much does it cost to attend?
                                </button>
                            </h2>
                            <div id="flush-collapseTwo" className="accordion-collapse collapse"
                                aria-labelledby="flush-headingTwo" data-bs-parent="#questions">
                                <div className="accordion-body">
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos, iusto tenetur accusantium tempore in dolorem similique sed quia animi corporis molestias labore sapiente provident explicabo mollitia nihil voluptates blanditiis fuga saepe quidem. Voluptatibus cumque officia qui ex quas temporibus quasi obcaecati ullam rem provident aliquid corrupti, eveniet dolorem quos suscipit!
                                </div>
                            </div>
                        </div>

                        {/* item three */}
                        <div className="accordion-item">
                            <h2 className="accordion-header" id="flush-headingThree">
                                <button className="accordion-button collapsed" type="button"
                                    data-bs-toggle="collapse" data-bs-target="#flush-collapseThree"
                                    aria-expanded="false" aria-controls="flush-collapseThree">
                                    What do I need to know?
                                </button>
                            </h2>
                            <div id="flush-collapseThree" className="accordion-collapse collapse"
                                aria-labelledby="flush-headingThree" data-bs-parent="#questions">
                                <div className="accordion-body">
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos, iusto tenetur accusantium tempore in dolorem similique sed quia animi corporis molestias labore sapiente provident explicabo mollitia nihil voluptates blanditiis fuga saepe quidem. Voluptatibus cumque officia qui ex quas temporibus quasi obcaecati ullam rem provident aliquid corrupti, eveniet dolorem quos suscipit!
                                </div>
                            </div>
                        </div>
                        {/* item 4 */}

                        <div className="accordion-item">
                            <h2 className="accordion-header" id="flush-headingFour">
                                <button className="accordion-button collapsed" type="button"
                                    data-bs-toggle="collapse" data-bs-target="#flush-collapseFour"
                                    aria-expanded="false" aria-controls="flush-collapseTwo">
                                    How Do I Sign Up?
                                </button>
                            </h2>
                            <div id="flush-collapseFour" className="accordion-collapse collapse"
                                aria-labelledby="flush-headingTwo" data-bs-parent="#questions">
                                <div className="accordion-body">
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos, iusto tenetur accusantium tempore in dolorem similique sed quia animi corporis molestias labore sapiente provident explicabo mollitia nihil voluptates blanditiis fuga saepe quidem. Voluptatibus cumque officia qui ex quas temporibus quasi obcaecati ullam rem provident aliquid corrupti, eveniet dolorem quos suscipit!
                                </div>
                            </div>
                        </div>


                        {/* item 5 */}

                        <div className="accordion-item">
                            <h2 className="accordion-header" id="flush-headingFive">
                                <button className="accordion-button collapsed" type="button"
                                    data-bs-toggle="collapse" data-bs-target="#flush-collapseFive"
                                    aria-expanded="false" aria-controls="flush-collapseFive">
                                    How Do I Find a Job?
                                </button>
                            </h2>
                            <div id="flush-collapseFive" className="accordion-collapse collapse"
                                aria-labelledby="flush-headingFive" data-bs-parent="#questions">
                                <div className="accordion-body">
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos, iusto tenetur accusantium tempore in dolorem similique sed quia animi corporis molestias labore sapiente provident explicabo mollitia nihil voluptates blanditiis fuga saepe quidem. Voluptatibus cumque officia qui ex quas temporibus quasi obcaecati ullam rem provident aliquid corrupti, eveniet dolorem quos suscipit!
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className='bg-primary p-5' id='instructors'>
                <div className="container">
                    <h2 className="text-center text-white">
                        Our Instructors

                    </h2>
                    <p className='lead text-center text-white mb-5'>
                        our instructors all have 5+ working experience as a web developer in the industry
                    </p>
                    <div className="row g-4">
                        <div className="col-md-6 col-lg-3">
                            <div className="card bg-light">
                                <div className="card-body text-center">
                                    <img className="rounded-circle mb-3" src="https://randomuser.me/api/portraits/men/11.jpg" alt="" />
                                    <h3 className="card-titile mb-3">
                                        Emeka GodsWill
                                    </h3>
                                    <p className="card-text">
                                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta rerum ipsum minus, quibusdam at architecto.
                                    </p>
                                    <a href=""> <i className="bi bi-twitter text-dark mx-1">

                                    </i>
                                    </a>

                                    <a href=""> <i className="bi bi-facebook text-dark mx-1"></i>
                                    </a>

                                    <a href=""> <i className="bi bi-linkedin text-dark mx-1"></i>
                                    </a>
                                    <a href=""> <i className="bi bi-instagram text-dark mx-1"></i>
                                    </a>


                                </div>




                            </div>
                        </div>



                        <div className="col-md-6 col-lg-3">
                            <div className="card bg-light">
                                <div className="card-body text-center">
                                    <img className="rounded-circle mb-3" src="https://randomuser.me/api/portraits/men/1.jpg" alt="" />
                                    <h3 className="card-titile mb-3">
                                        Chijoke Isreal
                                    </h3>
                                    <p className="card-text">
                                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta rerum ipsum minus, quibusdam at architecto.
                                    </p>
                                    <a href=""> <i className="bi bi-twitter text-dark mx-1"></i></a>
                                    <a href=""> <i className="bi bi-facebook text-dark mx-1"></i></a>
                                    <a href=""> <i className="bi bi-linkedin text-dark mx-1"></i></a>
                                    <a href=""> <i className="bi bi-instagram text-dark mx-1"></i></a>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="card bg-light">
                                <div className="card-body text-center">
                                    <img className="rounded-circle mb-3" src="https://randomuser.me/api/portraits/women/6.jpg" alt="" />
                                    <h3 className="card-titile mb-3">
                                        Patricia Godsbest
                                    </h3>
                                    <p className="card-text">
                                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta rerum ipsum minus, quibusdam at architecto.
                                    </p>
                                    <a href=""> <i className="bi bi-twitter text-dark mx-1"></i></a>
                                    <a href=""> <i className="bi bi-facebook text-dark mx-1"></i></a>
                                    <a href=""> <i className="bi bi-linkedin text-dark mx-1"></i></a>
                                    <a href=""> <i className="bi bi-instagram text-dark mx-1"></i></a>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="card bg-light">
                                <div className="card-body text-center">
                                    <img className="rounded-circle mb-3" src="https://randomuser.me/api/portraits/women/91.jpg" alt="" />
                                    <h3 className="card-titile mb-3">
                                        Nancy Grace
                                    </h3>
                                    <p className="card-text">
                                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta rerum ipsum minus, quibusdam at architecto.
                                    </p>
                                    <a href=""> <i className="bi bi-twitter text-dark mx-1"></i></a>
                                    <a href=""> <i className="bi bi-facebook text-dark mx-1"></i></a>
                                    <a href=""> <i className="bi bi-linkedin text-dark mx-1"></i></a>
                                    <a href=""> <i className="bi bi-instagram text-dark mx-1"></i></a>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>



            {/* contact and maps */}

            <section className='p-5'>
                <div className="container">
                    <div className="row g-4">
                        <div className="col-md">
                            <h2 className='text-center mb-4'>

                                Contact Info
                            </h2>

                            <ul className="list-group list-group-flush lead">
                                <li className="list-group-item">
                                    <span className='fw-bold'>
                                        Main-Location:</span>
                                    50 main street Boston Ma
                                </li>

                                <li className="list-group-item">
                                    <span className='fw-bold'>
                                        Enrollment Email:</span>
                                    30das@gmail.com
                                </li>

                                <li className="list-group-item">
                                    <span className='fw-bold'>
                                        Enrollment Phone:</span>
                                    653-8785-97
                                </li>

                                <li className="list-group-item">
                                    <span className='fw-bold'>
                                        Student Phone:</span>
                                    333-746-888
                                </li>

                            </ul>

                        </div>

                        <div className="col-md">
                            <div id='map' ref={mapContainer} />
                        </div>
                    </div>

                </div>
            </section>


            {/* Footer */}
            <footer className="bg-dark text-white text-center position-relative">
                <div className="container">
                    <p className="lead">
                        Copyright:  © 2025 Frontend Bootcamp
                    </p>
                    <a href="" className="position-absolute bottom-0 end-0 p-5">
                        <i className="bi bi-arrow-up-circle h1"></i>
                    </a>
                </div>
            </footer>





            <div class="modal fade" id="enroll" tabindex="-1" aria-labelledby="enrollLabel" aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="enrollLabel"><span className='text-primary'>Enrollment Form</span> </h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <p className='lead'>

                                fill out this form and you will be enrolled in the course

                            </p>

                            <form action="">
                                <div className="mb-3">
                                    <label for="first-name" className='col-form-label'>First Name</label>
                                    <input type="text" className="form-control" id="first-name" />
                                </div>

                                <div className="mb-3">
                                    <label for="last-name" className='col-form-label'>Last Name</label>
                                    <input type="text" className="form-control" id="last-name" />
                                </div>

                                <div className="mb-3">
                                    <label for="email" className='col-form-label'>Email</label>
                                    <input type="text" className="form-control" id="email" />
                                </div>

                                <div className="mb-3">
                                    <label for="phone" className='col-form-label'>Phone</label>
                                    <input type="text" className="form-control" id="phone" />
                                </div>

                            </form>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary">Submit</button>
                        </div>
                    </div>
                </div>
            </div>


        </>
    )
}

export default html