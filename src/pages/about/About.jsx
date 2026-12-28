import React from 'react'
import OurStory from '../../components/ourStory/OurStory'
import Delivery from '../../components/delivery/Delivery'
import Statistics from '../../components/statistics/Statistics'
import TeamMembers from '../../components/teamMembers/TeamMembers'
function About() {
  return (
    <div>
      <OurStory/>
      <Statistics/>
      <TeamMembers/>
      <Delivery/>
    </div>
  )
}

export default About
