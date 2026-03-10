import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Main_Projects from '@/components/Main_Projects'

const projects = () => {
  return (
    <>
      <div className='bg-[url(https://www.plusqueduweb.com/wp-content/uploads/2024/07/Formation-maintenance-informatique-studi-1024x585.png)] bg-cover min-h-screen bg-center flex flex-col items-center bg-fixed'>
        <Header className="flex-row" />
        <Main_Projects />
        <div className='my-6 w-full h-auto'>
          <Footer />
        </div>
      </div>
    </>
  )
}

export default projects