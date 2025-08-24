import React from 'react'
import { Mail, MapPin, Phone, ChevronRight } from 'lucide-react';

const Page1 = () => {
    return (
        <div>

            <div className="text-center text-black bg-[#48e4d4] p-1 text-lg font-medium">
                <p>Start your professional journey as an AQ Practitioner by enrolling now on our upcoming Certification Programs! Enrol Today!</p>
            </div>

            <div className="min-h-screen bg-[radial-gradient(circle,#a7f3f0_0%,white_100%)]">

                <div className="flex flex-row gap-10 p-10">
                    <img src="/vector.png" className="h-10" />

                    <div className="text-right bg-none">
                        <select name="Products" className="bg-transparent">
                            <option value="l">Products</option>
                            <option value="n">v0 by vercel</option>
                            <option value="l">loveable</option>
                        </select>

                        <select name="Solutions" className="bg-transparent">
                            <option value="1">Solution</option>
                            <option value="2">Solution 1</option>
                            <option value="3">Solution 2</option>
                        </select>

                        <select name="Why us" className="bg-transparent">
                            <option value="w">Why Us</option>
                            <option value="p">Results</option>
                            <option value="l">Scalable</option>
                        </select>

                        <select name="Partners" className="bg-transparent">
                            <option value="w">Partners</option>
                            <option value="p">Results</option>
                            <option value="l">Scalable</option>
                        </select>

                        <select name="Resources" className="bg-transparent">
                            <option value="w">Resources</option>
                            <option value="p">Results</option>
                            <option value="l">Scalable</option>
                        </select>
                    </div>

                    <div className='flex gap-2'>
                        <button className="p-1 px-3 text-white transition-all duration-300 ease-in-out bg-yellow-500 rounded-3xl hover:bg-yellow-600 hover:scale-105">
                            Start Free Trial
                        </button>
                        <button className="p-1 px-3 text-yellow-500 transition-all duration-300 ease-in-out border-2 border-yellow-500 rounded-3xl sm:text-sm hover:bg-yellow-600 hover:scale-105 hover:text-white">
                            Request A Demo
                        </button>
                    </div>
                    <div className="flex justify-right">
                        <img src="/ellipse-3.png" className="h-10" />
                        <p>Login</p>
                        <img src="/vector-4.png" className="h-10 p-2 border border-b border-yellow-500 rounded-3xl" />
                        <p>Support</p>
                    </div>
                </div>

                <div className="text-center fixed-center md:flex-row ">
                    <h1 className='p-10 mt-20 text-5xl font-bold text-center'>
                        Have a tour! Explore the <br /> Employment Hero <br /> platform.
                    </h1>
                    <br />
                    <img src='/div-img-card1.png' className='h-40 p-2 -mt-[160px] ml-[190px]' />

                    <p className="text-xl">
                        Get hands on with guided product demonstrations, watch <br />
                        our quick videos and understand the value Employment Hero <br />
                        can bring to your organisation.
                    </p>
                </div>

                <div className="flex justify-center gap-4 mt-4">
                    <button className="p-2 px-3 text-white transition-all duration-300 ease-in-out bg-yellow-500 rounded-3xl hover:bg-yellow-600 hover:scale-105">
                        Start Guide Product Tour
                    </button>
                    <button className="p-2 px-10 text-yellow-500 transition-all duration-300 ease-in-out border-2 border-yellow-500 rounded-3xl hover:bg-yellow-600 hover:scale-105 hover:text-white">
                        Explore
                    </button>
                </div>

                <img src="/i.png" className="ml-[1000px] h-[140px] rounded-2xl mb-[200px] shadow-lg shadow-gray-300 " />
            </div>

            <img src='/logo-animate.png' className="h-8 ml-[700px] -mt-[100px]" />

            <h1 className="text-xl font-bold ml-[100px] mb-[400px]">Customer Rate - 4.5</h1>
            <div className="absolute inset-0 flex items-center justify-center ml-[700px] mt-[1100px]">
                <div className="w-[500px] h-[500px] rounded-full border border-blue-400 opacity-40"></div>
                <div className="w-[600px] h-[600px] rounded-full border border-blue-400 opacity-40 absolute"></div>
                <div className="w-[700px] h-[700px] rounded-full border border-blue-400 opacity-40 absolute"></div>
            </div>

            <img src="/download-1.png" className='h-[400px] ml-[800px] -mt-[400px]' />

            <div className="relative z-10 p-10 -mt-[300px] ml-[200px]">
                <h1 className="text-3xl font-bold">Create contracts <br /> in a matter of seconds</h1>
                <br />
                <p className="text-gray-600">Draft contracts from automated templates and <br /> refine them with Juro’s AI Assistant.</p>
                <button className="px-6 py-2 mt-4 text-black transition-all duration-300 ease-in-out bg-yellow-500 rounded-3xl hover:bg-yellow-600 hover:scale-105 hover:text-white">Learn More</button>
            </div>

            <div className="w-40 h-10 bg-yellow-600 rounded-xl">
                <p className="p-2 text-white">discovery</p>
                <img src="/vector-1.png" />
            </div>

            <div className="">
                <h1 className="p-10 text-3xl font-bold text-center">Simple to set up, easy to stay organized</h1>
                <img src='/image-7.png' className='ml-[400px] h-[500px]' />
            </div>

            <div className="pl-[200px] pr-[200px]">
                <h1 className="p-20 text-4xl font-bold text-left">
                    Professional Leadership & Business <br /> Development Coaching
                </h1>
                <section>
                    <img src="/image-8.png" className="h-[500px] p-10 -mt-[60px]" />
                </section>
                <section>
                    <div className="ml-[700px] w-300">
                        <h1 className="text-3xl font-bold -mt-[400px]">1. Customized Training</h1>
                        <p>Empowering your team with the skills to take ownership, drive performance, and achieve organizational excellence.</p>
                        <hr className="border-t-2 border-black my-4" />
                        <h1 className="text-3xl font-bold">2. Professional & Agile coaching</h1>
                        <p>Professional & Agile coaching in accountability management, fostering a culture of ownership and continuous improvement.</p>
                        <hr className="border-t-2 border-black my-4" />
                        <h1 className="text-3xl font-bold">3. Tech Solutions</h1>
                        <p>Leverage cutting-edge tech solutions in accountability management to ensure transparency, enhance tracking, and streamline compliance.</p>
                        <hr className="border-t-2 border-black my-4" />
                    </div>
                </section>
            </div>

            <br />

            {/* --- Contact + Footer unchanged except img fixed --- */}

            <footer className="py-12 mt-[300px] text-black bg-[#48e4d4]">
                <div className="container px-4 mx-auto">
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-4">
                        <div className="flex flex-col items-center text-center md:items-start md:text-left">
                            <div className="flex items-center mb-4">
                                <img src="/Vector-black.png" alt="Accountability Management Logo" className="h-10" />
                                <h1 className="text-lg font-bold">Accountability <br /></h1>
                                <h1 className="text-lg font-bold text-white">Management</h1>
                            </div>
                            <p className="text-sm text-black">&copy; Copyrights 2024, All Rights Reserved.</p>
                        </div>
                        {/* other footer columns stay same */}
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Page1
