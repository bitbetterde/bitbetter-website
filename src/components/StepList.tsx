import type React from 'react'

interface StepListProps {
  steps: Array<{ title: string; text: string }>
  light?: boolean
  headingLevel?: 3 | 4
  // Two columns fit the narrower text column of the service pages
  columns?: 2 | 4
}

const StepList: React.FC<StepListProps> = ({
  steps,
  light = false,
  headingLevel = 3,
  columns = 4,
}) => {
  const Heading = `h${headingLevel}` as const
  return (
    <ol
      className={`grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10 ${columns === 4 ? 'xl:grid-cols-4' : ''}`}
    >
      {steps.map(({ title, text }, i) => (
        <li
          key={title}
          className={`border-t pt-5 ${light ? 'border-white/30' : 'border-black/30'}`}
        >
          <span className='font-grotesk text-lg opacity-60' aria-hidden='true'>
            {i + 1}
          </span>
          <Heading className='font-grotesk font-medium text-xl mt-2'>{title}</Heading>
          <p className='text-base md:text-lg/7 opacity-75 mt-2'>{text}</p>
        </li>
      ))}
    </ol>
  )
}

export default StepList
