import { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import './base.css'

const mainMenu1 = [
  {
    id: "corals",
    label: "Corals",
    href: "#corals",
    children: [
      { id: "lps", label: "LPS", href: "#lps" },
      { id: "sps", label: "SPS", href: "#sps" },
      { id: "zoanthids", label: "Zoanthids", href: "#zoanthids" },
      { id: "soft-corals", label: "Soft Corals", href: "#soft-corals" },
      { id: "mushrooms", label: "Mushrooms", href: "#mushrooms" }
    ]
  },
  { id: "wysiwyg", label: "WYSIWYG", href: "#wysiwyg" },
  {
    id: "inverts",
    label: "Inverts",
    href: "#inverts",
    children: [
      { id: "anemones", label: "Anemones", href: "#anemones" },
      { id: "clams", label: "Clams", href: "#clams" }
    ]
  },
  { id: "macro-algae", label: "Macro Algae", href: "#macro-algae" },
  {
    id: "supplies",
    label: "Supplies",
    href: "#supplies",
    children: [
      { id: "merch", label: "Merch", href: "#merch" }
    ]
  },
  {
    id: "services",
    label: "Services",
    href: "#services",
    children: [
      { id: "appointments", label: "Appointments", href: "#appointments" }
    ]
  },
  {
    id: "articles",
    label: "Articles",
    href: "#articles",
    children: [
      { id: "about-us", label: "About Us", href: "#about-us" },
      { id: "service-refund-policy", label: "Service Refund Policy", href: "#service-refund-policy" },
      { id: "doa-policy", label: "DOA Policy", href: "#doa-policy" }
    ]
  }
]
const mainMenu2 = [
  { id: "home", label: "Home", href: "#home" },
  {
    id: "services",
    label: "Services",
    children: [
      { id: "design", label: "Graphic Design", href: "#design" },
      { id: "music", label: "Music Production", href: "#music" },
      { id: "games", label: "Game Development", href: "#games" }
    ]
  },
  {
    id: "work",
    label: "Our Work",
    children: [
      { id: "releases", label: "Releases", href: "#releases" },
      { id: "portfolio", label: "Portfolio", href: "#portfolio" }
    ]
  },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" }
]

function App() {

  return (
    <>
      <Navbar brand={{name:"Omegaquatics", logoUrl:"src/assets/basic_icon_svg.svg"}} items={mainMenu1}></Navbar>
      <Navbar brand={{name:"living water studios."}} items={mainMenu2} align='right' position='right' sticky={false} layout='vertical'></Navbar>
    </>
  )
}

export default App
