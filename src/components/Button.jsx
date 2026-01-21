function Button(props) {

    // destrutturiamo props
    const {title, description, isOpen, onAccToggle} = props;

  return (
    
   
      <button className="lang-button"
      onClick={onAccToggle}>
        {props.title}
      </button>
      
    
  )
}

export default Button