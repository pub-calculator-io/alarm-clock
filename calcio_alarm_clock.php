<?php
/*
Plugin Name: Alarm Clock by Calculator.iO
Plugin URI: https://www.calculator.io/alarm-clock/
Description: Set the perfect wake-up time with our free online alarm clock. Enjoy customizable sounds, reliable alerts, and precise timing to boost your daily routine.
Version: 1.0.0
Author: www.calculator.io / Alarm Clock
Author URI: https://www.calculator.io/
License: GPLv2 or later
Text Domain: calcio_alarm_clock
*/

if (!defined('ABSPATH')) exit;

if (!function_exists('add_shortcode')) return "No direct call for Alarm Clock by www.calculator.io";

function calcio_alarm_clock_shortcode(){
    $page = 'index.html';
    return '<h2><img src="' . esc_url(plugins_url('assets/images/icon-48.png', __FILE__ )) . '" width="48" height="48">Alarm Clock</h2><div><iframe style="background:transparent; overflow: scroll" src="' . esc_url(plugins_url($page, __FILE__ )) . '" width="100%" frameBorder="0" allowtransparency="true" onload="this.style.height = this.contentWindow.document.documentElement.scrollHeight + \'px\';" id="calcio_alarm_clock_iframe"></iframe></div>';
}


add_shortcode( 'calcio_alarm_clock', 'calcio_alarm_clock_shortcode' );