import React from 'react'

const ProjectCard = ({title,description,image ,tech}) => {
  return (
      
<div className='bg-dark-300 rounded-2xl overflow-hidden hover:-translate-y-2 transition duration-300 cursor-pointer'>
<img className='w-full h-60 object-cover' src={image} alt={title} />
<div className='p-6'>
    <h3 className='font-semibold text-xl mb-2'>{title}</h3>
    <p className='text-gray-400 mb-4'>{description}</p>
    <div className='flex flex-wrap gap-2 mb-4'>
        {tech.map((item,indexs)=>(
            <span key={indexs} className='px-3 py-1 bg-dark-400 rounded-full text-sm'>{item}</span>
        ))}
    </div>
    <div className='flex gap-2'>
      <a href='#' className='px-3 py-2 bg-purple-700 font-semibold w-1/2 rounded-lg text-center hover:bg-purple-600 transition-duration-300'>View Demo</a>
      <a href='#' className='px-3 py-2 border border-purple border-2 font-semibold w-1/2 rounded-lg text-center hover:bg-purple-400 transition-duration-300' >Code</a>
    </div>
</div>
</div>
  
  )
}

export default ProjectCard