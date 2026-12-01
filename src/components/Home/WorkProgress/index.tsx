'use client'
import Image from 'next/image'

const Progresswork = ({ isColorMode }: { isColorMode: Boolean }) => {

  const interests = [
    {
      title: 'Software Development',
      description:
        'Building web applications and exploring modern technologies to solve practical problems.',
    },
    {
      title: 'Teaching & Knowledge Sharing',
      description:
        'Helping students understand programming concepts and develop practical technical skills.',
    },
    {
      title: 'Learning & Innovation',
      description:
        'Exploring new technologies, experimenting with ideas and continuously improving my knowledge.',
    },
  ]

  return (
    <section
      className={`scroll-mt-25 ${
        isColorMode
          ? 'dark:bg-darklight bg-section'
          : 'dark:bg-darkmode bg-white'
      }`}
      id='about'
    >
      <div className='container mx-auto max-w-6xl px-4'>
        <div className='grid md:grid-cols-12 items-center gap-7'>

          {/* Left Image */}
          <div className='md:col-span-6'>
            <Image
              src='/images/work-progress/progress-work.png'
              alt='About Maitrik Thakkar'
              width={375}
              height={0}
              quality={100}
              style={{ width: '100%', height: 'auto' }}
              className='md:block hidden'
            />
          </div>

          {/* Right Content */}
          <div
            className='md:col-span-6'
            data-aos='fade-left'
            data-aos-delay='200'
            data-aos-duration='1000'
          >
            <div className='flex gap-2 items-center'>
              <span className='w-3 h-3 rounded-full bg-success'></span>
              <span className='font-medium text-midnight_text text-sm dark:text-white/50'>
                A LITTLE ABOUT ME
              </span>
            </div>

            <h2 className='pt-9 pb-6 text-midnight_text font-bold dark:text-white text-4xl'>
              Technology, Development & Teaching
            </h2>

            <p className='text-grey dark:text-white/70 text-base leading-relaxed'>
              I'm Maitrik Thakkar, an IT professional and Assistant Professor
              interested in technology, software development and education.
              I enjoy building practical digital solutions, exploring new
              technologies and sharing knowledge with others.
            </p>

            <p className='text-grey dark:text-white/70 text-base leading-relaxed mt-4'>
              My journey combines hands-on software development experience
              with teaching and continuous learning. I believe in learning
              by building, experimenting and sharing ideas.
            </p>

            {/* Areas of Interest */}
            <div className='block mx-auto pt-8'>
              {interests.map((item, index) => (
                <div
                  key={index}
                  className='flex flex-col gap-2 mb-6'
                >
                  <h3 className='text-midnight_text dark:text-white text-lg font-semibold'>
                    {item.title}
                  </h3>

                  <p className='text-grey dark:text-white/60 text-sm leading-relaxed'>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Progresswork