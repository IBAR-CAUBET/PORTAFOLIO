import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Main_Contact from '@/components/Main_Contact'
import React from 'react'

const contact = () => {
  return (
    <>
      <div className='bg-[url(https://d2ooyrflu7lhqd.cloudfront.net/boringowl_io_developer_working_in_front_of_computer_there_is_pr_84485ed3_b01a_4fba_a60d_889c02738a16_69337ebf53.png)] bg-cover min-h-screen bg-center flex flex-col items-center'>
        <div className='flex justify-center items-center w-1/2 flex-col'>
          <Header className="flex-row" />
        </div>
        <div className='my-2 w-[30%]'>
          <Main_Contact />
        </div>
        <div className='my-6 w-full h-auto'>
          <Footer />
        </div>
      </div>
    </>
  )
}

export default contact