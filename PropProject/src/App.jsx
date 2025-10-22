import React from 'react'
import Card from './Card.jsx'

const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    company: "Amazon",
    datePosted: "5 days ago",
    post: "Senior UI/UX Designer",
    tag1: "Part time",
    tag2: "Senior level",
    pay: "$120/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    company: "Google",
    datePosted: "2 weeks ago",
    post: "Frontend Engineer",
    tag1: "Full time",
    tag2: "Mid level",
    pay: "$140/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    company: "Microsoft",
    datePosted: "10 days ago",
    post: "Cloud Solutions Architect",
    tag1: "Full time",
    tag2: "Senior level",
    pay: "$160/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    company: "Netflix",
    datePosted: "3 weeks ago",
    post: "Backend Developer",
    tag1: "Part time",
    tag2: "Mid level",
    pay: "$110/hr",
    location: "Los Angeles, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    company: "Apple",
    datePosted: "1 week ago",
    post: "iOS Developer",
    tag1: "Full time",
    tag2: "Senior level",
    pay: "$180/hr",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    company: "Meta",
    datePosted: "4 days ago",
    post: "Product Designer",
    tag1: "Part time",
    tag2: "Junior level",
    pay: "$100/hr",
    location: "Dublin, Ireland"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    company: "Tesla",
    datePosted: "6 weeks ago",
    post: "Machine Learning Engineer",
    tag1: "Full time",
    tag2: "Senior level",
    pay: "$170/hr",
    location: "Berlin, Germany"
  },
  {
    brandLogo: "https://logo.clearbit.com/adobe.com",
    company: "Adobe",
    datePosted: "8 days ago",
    post: "Visual Designer",
    tag1: "Part time",
    tag2: "Mid level",
    pay: "$115/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    company: "NVIDIA",
    datePosted: "3 weeks ago",
    post: "AI Research Scientist",
    tag1: "Full time",
    tag2: "Senior level",
    pay: "$200/hr",
    location: "Santa Clara, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/ibm.com",
    company: "IBM",
    datePosted: "10 weeks ago",
    post: "Software Engineer Intern",
    tag1: "Part time",
    tag2: "Junior level",
    pay: "$60/hr",
    location: "Pune, India"
  }
];


const App = () => {
  return (
    <div className='parent'> 
    {jobOpenings.map(function(elem,idx){
      return <Card key={idx} company={elem.company} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} brandLogo={elem.brandLogo} />

    })}
    </div>
  )
}

export default App

