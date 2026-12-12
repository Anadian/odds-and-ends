#!/usr/bin/env node

import Sh from 'shelljs';
import HJSON from 'hjson';

if( process.argv.length === 3 ){
	const ksd_config = Sh.exec( 'kscreen-doctor -j' ).stdout;
	const json_object = HJSON.parse( ksd_config );
	const brightness_f64 = json_object.outputs[0].brightness;
	const brightness = 100 * brightness_f64;
	const adjustment = parseInt( process.argv[2], 10 );
	const new_brightness = Math.min( Math.max( Math.floor( brightness + adjustment ), 0 ), 100 );
	Sh.exec( `kscreen-doctor output.eDP-1.brightness.${new_brightness}` );
} else{
	console.log( process.argv );
}

