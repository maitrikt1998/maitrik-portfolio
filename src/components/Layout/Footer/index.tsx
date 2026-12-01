import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className='bg-darkmode relative z-1 border-t border-dark_border px-6'>
      <div className='container mx-auto max-w-6xl px-4'>
        <div className='grid md:grid-cols-12 grid-cols-1 sm:grid-cols-12'>

          {/* Introduction */}
          <div className='md:col-span-4 sm:col-span-6 col-span-12 sm:border-r border-b border-solid border-dark_border flex items-center sm:border-b-0 sm:min-h-25 py-10'>
            <div className='sm:text-start text-center sm:w-auto w-full'>
              <Link href='/' className='text-3xl font-bold text-white'>
                Maitrik Thakkar
              </Link>

              <h2 className='text-white py-8 text-3xl leading-tight font-bold'>
                Technology, Development & Teaching.
              </h2>

              <p className='text-white/50 text-base'>
                Exploring technology, building practical solutions and
                sharing knowledge.
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className='md:col-span-4 sm:col-span-6 col-span-12 sm:flex items-center sm:min-h-25 py-10 justify-center shrink-0 md:border-r border-b sm:border-b-0 border-solid border-dark_border'>
            <div className='flex flex-col md:items-start items-center'>
              <span className='text-lg font-bold text-white pb-4 inline-block'>
                Get in Touch
              </span>

              <div className='pb-5'>
                <p className='text-base font-bold text-white'>Email</p>
                <p className='text-lg text-white/50'>
                  Maitrik@gmail.com
                </p>
              </div>

              <div>
                <p className='text-base font-bold text-white'>Location</p>
                <p className='text-lg text-white/50'>
                  Ahmedabad, Gujarat, India
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className='md:col-span-4 col-span-12 sm:flex items-center justify-end md:min-h-25 py-10'>
            <div className='md:w-3/4 w-full sm:text-start text-center'>
              <span className='font-bold text-white pb-4 inline-block text-2xl'>
                Quick Links
              </span>

              <ul className='flex flex-col gap-4'>
                <li>
                  <Link href='/#about' className='text-white/50 hover:text-primary'>
                    About Me
                  </Link>
                </li>
                <li>
                  <Link href='/#what-i-do' className='text-white/50 hover:text-primary'>
                    What I Do
                  </Link>
                </li>
                <li>
                  <Link href='/#skills' className='text-white/50 hover:text-primary'>
                    Skills
                  </Link>
                </li>
                <li>
                  <Link href='/#projects' className='text-white/50 hover:text-primary'>
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href='/#contact' className='text-white/50 hover:text-primary'>
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className='text-center p-7 border-t border-solid border-dark_border'>
        <p className='text-base text-white/50'>
          © {new Date().getFullYear()} Maitrik Thakkar. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
