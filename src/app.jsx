import './app.css'
import {create} from 'zustand';
import { useState } from 'react';
import * as func from './secondary_functions.jsx'

const coin_tracker = create((set) => ({
  coins: 0,
  rate: 0,
  add_coin: (add_coins = 1) => set((state) => ({...state, coins: state.coins + add_coins})),
  remove_coin: (remove_coins) => set((state) => ({...state, coins: state.coins - remove_coins})),
  add_rate: (add_rate) => set((state) => ({...state, rate: state.rate + add_rate}))
}))

function Button() {
  const add_coin = coin_tracker((state) => state.add_coin);
  const clicked = () => {
    add_coin();
  }

  return <div className='button' onClick={clicked}></div>
}

//ui should be at the top
function Money_Tracker() {
  const coins = coin_tracker((state) => state.coins);
  const rate = coin_tracker((state) => state.rate);

  return (
    <div className='money_tracker'>
      <h1 className='coins'>{func.formatter(coins)} Coins</h1>
      <p className='rate'>Rate: {func.formatter(rate)} Coins per Second</p>
    </div>
  )
}

/**
 * A component that displays an upgrade.
 *
 * @typedef {object} UpgradeProps
 * @property {string} name Name of the upgrade
 * @property {Number} cost Cost of the upgrade
 * @property {Number} rate Rate of coins gained every second
 *
 * @param {UpgradeProps} props
 * @returns {JSX.Element}
*/

//on hover shows exact number and description?
function Upgrade_Module(props) {
  const coins = coin_tracker((state) => state.coins);
  const remove_coins = coin_tracker((state) => state.remove_coin);
  const add_rate = coin_tracker((state) => state.add_rate);
  const [amount, change_amount] = useState(0);
  const [cost, change_cost] = useState(props.cost);
  const [string_amount, change_string] = useState(func.formatter(props.cost));

  const check_valid_upgrade = () => {
    if (coins < cost) {
      return;
    }

    let new_cost = cost + Math.round(cost/7.5);
    remove_coins(cost);
    add_rate(props.rate);
    change_amount(amount => amount + 1);
    change_cost(new_cost);
    change_string(new_cost);
  }

  const show_desc = () => {

  }

  return (
    <div onClick={check_valid_upgrade} className='upgrade'>
      <p className='upgrade_name'>{props.name}</p>
      <p className='upgrade_rate'>{props.rate} coin(s) per second</p>
      <p className='upgrade_cost'>Cost: {string_amount}</p>
      <p className='upgrade_amount'>x{amount}</p>
    </div>
  );
}

//make this more modular soon...
function Upgrade_UI() {
  const rate = coin_tracker((state) => state.rate);
  const add_coins = coin_tracker((state) => state.add_coin);
  func.useInterval(() => {
    add_coins(rate);
  }, 1000)

  //worry about game balancing later
  return (
    <div className='upgrade_ui'>
      <p className='upgrade_header'>UPGRADES</p>
      <div className='upgrades'>
        <Upgrade_Module name="Auto Clicker" cost={15} rate={1}></Upgrade_Module>
        <Upgrade_Module name="Stylus Machine" cost={50} rate={2}></Upgrade_Module>
        <Upgrade_Module name="Chinese Clicker" cost={375} rate={5}></Upgrade_Module>
      </div>
    </div>
  )
}

function Info_UI() {
  return (
    <div className='info_ui'>
      <Money_Tracker></Money_Tracker>
      <Upgrade_UI></Upgrade_UI>
    </div>
  )
}

function App() {
  return (
    <div className='app'>
      <Button></Button>
      <Info_UI></Info_UI>
    </div>
  )
}

export default App