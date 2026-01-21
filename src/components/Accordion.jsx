function Accordion(props) {
  
    const {description, isOpen} = props;

  return (
    <>
      {isOpen && <p>{description}</p>}
    </>
  )
}

export default Accordion