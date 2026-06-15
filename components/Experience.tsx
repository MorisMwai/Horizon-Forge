import React from 'react'
import { LampDemo } from './ui/Lamp'
import { Button } from './ui/MovingBorder'
import { workExperience } from '@/data'
import { Timeline } from './ui/timeline'

const Experience = () => {
  return (
    <div
        className='py-10 relative w-full'
        id='experience'
    >
      <div className='relative z-10 mt-[-2rem]'>
        <LampDemo />
      </div>

        <div className="relative z-20 mt-[-15rem]">
          <Timeline
            data={workExperience.map((item) => ({
              title: item.year,
              content: (
                <Button
                key={item.id}
                duration={Math.floor(Math.random() * 10000) + 10000}
                borderRadius='1.75rem'
                className='flex-1 text-white border-neutral-200 dark:border-slate-800'>
                  <div className='flex lg:flex-col flex-col lg:items-center p-3 py-6 md:p-5 lg:p-10 gap-2'>
                    <img src={item.thumbnail} alt={item.title} className='lg:w-32 md:w-20 w-16' />
                    <div className='lg:ms-5'>
                      <h1 className='text-start text-xl md:text-2xl font-bold'>
                        {item.title}
                      </h1>
                      <p className='text-start text-white-100 mt-3 font-semibold'>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Button>
              ),
            }))}
          />
        </div>
    </div>
  )
}

export default Experience