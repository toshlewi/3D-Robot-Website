import 'boxicons/css/boxicons.min.css';
import Spline from '@splinetool/react-spline';

const Hero = () => {
  return (
    <main className="flex lg:mt-20 flex-col lg:flex-row items-center justify-between min-h-[calc(90vh-6rem)]">
        <div className = "max-w-xl ml-[5%] z-10 mt-[90%] md:mt-[60%] lg:mt-0">
            {/*Tag Box-with Gradient*/}
            <div className="relative w-[95%] sm:w-48 h-10 bg-gradient-to-r from-[#656565] to-[#e99b63] shadow-[0_0_15px_rgba(255,255,255,0.4)] rounded-full">
                <div className="absolute inset-[3px] bg-black rounded-full flex items-center justify-center gap-1">
                    <i class='bx bx-diamond'></i> 
                    INTRODUCING
                </div>
            </div>
            {/*Main Hading*/}
            <h1 className ="text-3xl sm :text-4xl md text-5xl lg:text-6xl font-semibold tracking-wider my-8">
                EMAIL FOR
                <br />
                DEVELOPERS
            </h1>

            {/*Description*/}
            <p className="text-base sm:text-lg tracking-wider text-gray-400 max-w-[25rem] lg:max-w-(30rem]">
                TOSH is the email platform built for developers. 
                With powerful APIs, flexible integrations, and robust security features, 
                TOSH makes it easy to build and scale email solutions that meet your unique needs.
            </p>

            {/*Buttons*/}
            <div className="flex gap-4 mt-12">
                <a className="border border-[#2a2a2a] py-2 sm:py-3 px-4 sm:px-5 rounded-full sm:text-lg text-sm font-semibold tracking-wider transition-all duration-300 hover:bg-[#1a1a1a]" href="">
                    Documentation <i class='bx bx-link-external' ></i>
                </a>

                <a className="border border-[#2a2a2a] py-2 sm:py-3 px-4 sm:px-10 rounded-full sm:text-lg text-sm font-semibold tracking-wider transition-all duration-300 hover:bg-[#1a1a1a] bg-gray-300 text-black hover:text-white" href="">
                    Get Started <i class='bx bx-link-external' ></i>
                </a>
            </div>
        </div>

        {/*3D Robot*/}
        <Spline className="absolute lg:top-o top-[-20%] bottom-0 lg:left-[25%] sm:lfet-[-2%] h-full" scene="https://prod.spline.design/5AZse-5W6xVvnQqa/scene.splinecode" />

    </main>
  )
}

export default Hero
