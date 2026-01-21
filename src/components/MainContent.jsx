import Lang from '../data/languages'
import { useState } from 'react'
import Accordion from './Accordion'
import Button from './Button'

function MainContent() {

    const [activeID, setActiveID] = useState(null);


    return (
        <div>
            {Lang.map((lang) => (
                <div className='button-container' key={lang.id}>
                    <Button
                        title={lang.title}
                        onAccToggle = {() => setActiveID(activeID === lang.id ? null : lang.id)}
                        isOpen = {activeID === lang.id}
                        description={lang.description}
                    />
                    <Accordion
                        description={lang.description}
                        isOpen = {activeID === lang.id} />
                </div>
            ))}
        </div>
    )
}

export default MainContent
