import React, { useContext } from 'react';
import Special from '../Special/Special';
import Friend from '../Friend/Friend';
import { AssetContext } from '../Grandpa/Grandpa';

const Cousin = ({name, asset}) => {
    return (
        <div>
            <h2>Cousin</h2>
            <p>{name}</p>
            <section>
                {
                    asset && <Special asset={asset}></Special>
                }
                {
                    name === 'Rubaya' && <Friend></Friend>
                }
            </section>
        </div>
    );
};

export default Cousin;