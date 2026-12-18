import * as React from "react"
import Layout from "../components/layout"
import Seo from "../components/structure/seo"
import CtaInvolved  from "../components/structure/cta-involved";
import CitizenScienceInvite from "../components/structure/citizen-science-invite";
import WhyUs from "../components/structure/why-us";
import OurTeam from "../components/structure/our-team";
import HelpYou from "../components/structure/help-you";
import Collaborators from "../components/structure/collaborators";
import FeaturedProject from "../components/structure/featured-project";
import NpmTools from "../components/structure/npm-tools";
import ModelFilmstrip from "../components/structure/model-filmstrip";
const IndexPage = () => (
  <Layout>
    <CtaInvolved />
    <CitizenScienceInvite />
    <WhyUs />
    <NpmTools />
    <ModelFilmstrip />
    <FeaturedProject />
    <Collaborators />
    <OurTeam />
    <HelpYou />
  </Layout>
)

/**
 * Head export to define metadata for the page
 *
 * See: https://www.gatsbyjs.com/docs/reference/built-in-components/gatsby-head/
 */
export const Head = () => <Seo title="Home - MicroPasts" description={'MicroPasts - a crowdfuelled archaeological and heritage citizen science platform'}/>

export default IndexPage