import React from 'react'
import Rooms from '../components/Rooms'
import Menu from '../components/Menu'
import Ours from '../components/Ours'
import Footer from '../components/Footer'


export default function RoomsPage() {
  return (
    <div>
      <Menu />
      <Rooms />
      <Ours />
      <Footer />
    </div>
  )
}
