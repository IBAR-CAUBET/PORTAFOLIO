


import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Main_About from '@/components/Main_About'
import React from 'react'

const about = () => {
    return (
        <>
            <div className='bg-[url(https://t3.ftcdn.net/jpg/09/18/65/84/360_F_918658445_iCtDxdEfyzt4ZBJ59vxqs81jH4HRDE99.jpg)] bg-cover min-h-screen bg-fixed bg-center flex flex-col items-center'>
                <Header />
                <Main_About />
                <div className='my-6 w-full h-auto'>
                    <Footer />
                </div>
            </div>
        </>
    )
}

export default about