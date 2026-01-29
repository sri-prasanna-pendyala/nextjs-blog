import Image from 'next/image';

const MDXComponents = {
  img: (props) => (
    <div className="relative w-full h-96 my-8">
      <Image 
        {...props} 
        fill 
        alt={props.alt || "Blog image"} 
        data-testid="optimized-image" 
        className="object-cover rounded-lg"
      />
    </div>
  ),
  pre: (props) => (
    <pre data-testid="code-block" className="bg-gray-900 text-white p-4 rounded-md overflow-x-auto my-4" {...props} />
  ),
};

export default MDXComponents;