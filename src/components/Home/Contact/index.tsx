import React from 'react'

const Contactform = () => {
  return (
    <section
      className='overflow-x-hidden bg-darkmode dark:bg-darklight'
      id='contact'>
      <div className='container mx-auto max-w-6xl px-4'>
        <div className='grid md:grid-cols-12 grid-cols-1 md:gap-7 gap-0'>
          <div
            className='row-start-1 col-start-1 row-end-2 md:col-end-7 col-end-12'
            data-aos='fade-left'
            data-aos-delay='200'
            data-aos-duration='1000'>
            <div className='flex gap-2 items-center justify-start'>
              <span className='w-3 h-3 rounded-full bg-success'></span>
              <span className='font-medium text-sm text-white'>
                GET IN TOUCH
              </span>
            </div>

            <h2 className='sm:text-4xl text-[28px] leading-tight font-bold text-white py-12'>
              Have an idea, question or opportunity? Let's connect and discuss.
            </h2>

            <div className='grid grid-cols-6 pb-12 border-b border-dark_border'>
              <div className='col-span-6'>
                <span className='text-white/50 text-lg'>Email</span>
                <p className='text-white text-lg'>
                  Maitrik@gmail.com
                </p>
              </div>
              <div className='col-span-6 pt-8'>
                <span className='text-white/50 text-lg'>Location</span>
                <p className='text-white text-lg'>
                  Ahmedabad, Gujarat, India
                </p>
              </div>
            </div>
          </div>

          <div
            data-aos='fade-right'
            data-aos-delay='200'
            data-aos-duration='1000'
            className="relative before:content-[''] before:absolute before:bg-[url('/images/contact/form-line.png')] before:bg-no-repeat before:w-[13rem] before:h-24 before:top-5% before:bg-contain before:left-[35%] before:z-1 before:translate-x-full lg:before:inline-block before:hidden after:content-[''] after:absolute after:bg-[url('/images/contact/from-round-line.png')] after:bg-no-repeat after:w-[6.3125rem] after:h-[6.3125rem] after:bg-contain after:top-1/2 after:-left-[25%] after:z-1 after:translate-x-1/2 after:translate-y-1/2 md:after:inline-block after:hidden md:row-start-1 row-start-2 md:col-start-8 col-start-1 row-end-2 col-end-13">
            <div className='lg:mt-0 mt-8 bg-white dark:bg-darkmode max-w-[50rem] m-auto pt-[2.1875rem] pb-8 px-[2.375rem] rounded-md relative z-10'>
              <h2 className='sm:text-3xl text-lg font-bold text-midnight_text mb-3 dark:text-white'>
                Send Me a Message
              </h2>

              <form className='flex w-full m-auto justify-between flex-wrap gap-4'>
                <div className='flex gap-4 w-full'>
                  <input
                    className='text-midnight_text w-full text-base bg-transparent dark:border-dark_border dark:text-white px-[0.9375rem] py-[0.830rem] border border-border focus:border-primary dark:focus:border-primary placeholder:text-grey rounded-lg focus-visible:outline-0'
                    type='text'
                    placeholder='Your name'
                  />
                  <input
                    type='email'
                    className='text-midnight_text w-full text-base bg-transparent dark:border-dark_border dark:text-white px-[0.9375rem] py-[0.830rem] border border-border focus:border-primary dark:focus:border-primary placeholder:text-grey rounded-lg focus-visible:outline-0'
                    placeholder='Your email'
                  />
                </div>

                <div className='w-full'>
                  <input
                    className='text-midnight_text w-full text-base bg-transparent dark:border-dark_border dark:text-white px-[0.9375rem] py-[0.830rem] border border-border focus:border-primary dark:focus:border-primary placeholder:text-grey rounded-lg focus-visible:outline-0'
                    type='text'
                    placeholder='Subject'
                  />
                </div>

                <div className='w-full'>
                  <textarea
                    className='text-midnight_text h-[9.375rem] w-full text-base bg-transparent dark:border-dark_border dark:text-white px-[0.9375rem] py-[0.830rem] border border-border focus:border-primary dark:focus:border-primary placeholder:text-grey rounded-lg focus-visible:outline-0'
                    placeholder='Write your message'></textarea>
                </div>

                <div className='w-full'>
                  <button
                    className='w-full bg-primary hover:bg-blue-700 text-white py-3 rounded-lg'
                    type='submit'>
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contactform