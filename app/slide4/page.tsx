import Slideshow from "../components/Slideshow"
import Slide1Enhanced from "../components/slides/Slide1Enhanced"
import Slide2Enhanced from "../components/slides/Slide2Enhanced"
import Slide3Enhanced from "../components/slides/Slide3Enhanced"
import Slide4Enhanced from "../components/slides/Slide4Enhanced"
import Slide5Enhanced from "../components/slides/Slide5Enhanced"
import Slide6Enhanced from "../components/slides/Slide6Enhanced"

export default function Slide4Page() {
  const slides = [
    <Slide1Enhanced key="slide1" />,
    <Slide2Enhanced key="slide2" />,
    <Slide3Enhanced key="slide3" />,
    <Slide4Enhanced key="slide4" />,
    <Slide5Enhanced key="slide5" />,
    <Slide6Enhanced key="slide6" />,
  ]

  return <Slideshow currentSlide={3}>{slides}</Slideshow>
}
