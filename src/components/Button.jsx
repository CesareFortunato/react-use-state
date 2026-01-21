function Button(props) {

    // destrutturiamo props
    const {title, description, isOpen, onAccToggle} = props;

  return (
    
    <div>
      <button className="lang-button"
      onClick={onAccToggle}>
        {props.title}
      </button>
      {isOpen && <p>{description}</p>}
      </div>
    
  )
}

export default Button