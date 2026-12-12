#!/usr/bin/env node

import Sh from 'shelljs';
import HJSON from 'hjson';

if( process.argv.length < 4 ){
	const ksd_config = Sh.exec( 'kscreen-doctor -j' ).stdout;
	const json_object = HJSON.parse( ksd_config );
	const brightness_f64 = json_object.outputs[0].brightness;
	const brightness = 100 * brightness_f64;
	if( process.argv.length === 3 ){
		const adjustment = parseInt( process.argv[2], 10 );
		if( isNaN(adjustment) === false ){
			const new_brightness = Math.min( Math.max( Math.floor( brightness + adjustment ), 0 ), 100 );
			Sh.exec( `kscreen-doctor output.eDP-1.brightness.${new_brightness}` );
			console.log( `Brightness: ${brightness} => ${new_brightness}` );
		} else{
			console.error( `Error: adjustment arg couldn't be parsed. adjustment=${adjustment} argv=${process.argv}` );
		}
	} else{
		console.log( `Brightness: ${brightness}` );
	}
} else{
	console.error( `Error: Too many args. argv=${process.argv}` );
}

