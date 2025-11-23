import {Component} from 'react'

import './index.css'

const countryAndCapitalsList = [
  {
    id: 'NEW_DELHI',
    capitalDisplayText: 'New Delhi',
    country: 'India',
  },
  {
    id: 'LONDON',
    capitalDisplayText: 'London',
    country: 'United Kingdom',
  },
  {
    id: 'PARIS',
    capitalDisplayText: 'Paris',
    country: 'France',
  },
  {
    id: 'KATHMANDU',
    capitalDisplayText: 'Kathmandu',
    country: 'Nepal',
  },
  {
    id: 'HELSINKI',
    capitalDisplayText: 'Helsinki',
    country: 'Finland',
  },
]

class Capitals extends Component {
  state = {selectedCapital: countryAndCapitalsList[0].id}

  getCountryWithCapital = () => {
    const {selectedCapital} = this.state
    const countryAndCapital = countryAndCapitalsList.find(
      each => each.id === selectedCapital,
    )
    return countryAndCapital.country
  }

  changeCapital = event => {
    this.setState({selectedCapital: event.target.value})
  }

  render() {
    const {selectedCapital} = this.state
    const country = this.getCountryWithCapital()
    console.log(selectedCapital, country)
    return (
      <div className="capitals-bg">
        <form className="capitals-form">
          <h1 className="country-select-heading">Countries And Capitals</h1>
          <br />
          <select
            name="capital"
            className="options"
            value={selectedCapital}
            onChange={this.changeCapital}
          >
            {countryAndCapitalsList.map(eachCountryAndCapials => (
              <option
                value={eachCountryAndCapials.id}
                key={eachCountryAndCapials.id}
              >
                {`${eachCountryAndCapials.capitalDisplayText}`}
              </option>
            ))}
          </select>
          <p className="questions-span">is capital of which country</p>
          <br />
          <p className="country">{`${country}`}</p>
        </form>
      </div>
    )
  }
}

export default Capitals
