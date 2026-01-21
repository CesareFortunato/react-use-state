import Lang from '../data/languages'
import { useState } from 'react'
import Accordion from './Accordion'

function MainContent() {


    return (
        <div>
            {Lang.map((lang) => (<Accordion
            key={lang.id}
            title={lang.title}
            description={lang.description}
            />) )}
        </div>
    )
}

export default MainContent
