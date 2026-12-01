'use client'
import Image from 'next/image'
import Link from 'next/link'

const Hero = () => {
  return (
    <section className='relative md:pt-44 pt-28 bg-white dark:bg-darklight bg-cover text-white'>
      <div className='container mx-auto max-w-6xl px-4 grid grid-cols-12 gap-4 relative z-10'>

        {/* Left Content */}
        <div
          className='md:col-span-6 col-span-12 p-4 md:px-4 px-0 space-y-4 flex flex-col items-start justify-center'
          data-aos='fade-right'
          data-aos-delay='200'
          data-aos-duration='1000'
        >
          <div className='flex gap-2 items-center'>
            <span className='w-3 h-3 rounded-full bg-success'></span>
            <span className='font-medium text-midnight_text text-sm dark:text-white/50'>
              Welcome to my personal website
            </span>
          </div>

          <h1 className='text-midnight_text font-bold dark:text-white text-4xl md:text-5xl md:leading-[1.15]'>
            Hi, I'm Maitrik Thakkar.
            <span className='block text-blue-600 mt-2'>
              Software Developer & Assistant Professor
            </span>
          </h1>

          <p className='text-grey dark:text-white/70 text-lg font-medium leading-relaxed'>
            I am a technology professional with experience in software development
            and a strong interest in teaching and innovation. My work combines
            building software applications, exploring emerging technologies and
            helping students develop practical technical skills.
          </p>

          <div className='flex flex-wrap gap-4 pt-3'>
            <Link
              href='#projects'
              className='py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-300 px-8'
            >
              View My Work
            </Link>

            <Link
              href='#contact'
              className='py-3 border border-blue-600 text-blue-600 dark:text-white rounded-md hover:bg-blue-600 hover:text-white transition duration-300 px-8'
            >
              Contact Me
            </Link>
          </div>

          <div className='mt-8'>
            <p className='text-sm font-normal text-grey dark:text-white/60'>
              Passionate about technology, continuous learning and sharing knowledge.
            </p>
          </div>
        </div>

        {/* Right Image */}
        <div className="md:col-span-6 col-span-12 relative before:absolute before:content-[''] before:bg-[url('/images/hero/line-leyar.svg')] before:bg-no-repeat before:left-1/2 before:top-0 before:h-24 before:w-52 before:-z-10 before:-translate-x-1/2 before:-translate-y-1/2 lg:before:inline-block before:hidden after:absolute after:content-[''] after:bg-[url('/images/hero/round-leyar.svg')] after:bg-no-repeat xl:after:inline-block after:hidden after:left-0 after:bottom-0 after:h-6.25 after:w-6.25 after:-z-10 after:-translate-x-1/2 after:translate-y-1/2">

          <Image
            src='/images/hero/Mt_Professional.png'
            alt='Maitrik Thakkar - IT Professional and Assistant Professor'
            width={350}
            height={150}
            quality={100}
            priority
            className='w-full h-auto object-contain'
          />

        </div>
      </div>
    </section>
  )
}

export default Hero
