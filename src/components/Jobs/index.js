import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import {AiFillStar} from 'react-icons/ai'
import {FiSearch} from 'react-icons/fi'
import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const employmentTypesList = [
  {label: 'Full Time', employmentTypeId: 'FULLTIME'},
  {label: 'Part Time', employmentTypeId: 'PARTTIME'},
  {label: 'Freelance', employmentTypeId: 'FREELANCE'},
  {label: 'Internship', employmentTypeId: 'INTERNSHIP'},
]

const salaryRangesList = [
  {label: '10 LPA and above', salaryRangeId: '1000000'},
  {label: '20 LPA and above', salaryRangeId: '2000000'},
  {label: '30 LPA and above', salaryRangeId: '3000000'},
  {label: '40 LPA and above', salaryRangeId: '4000000'},
]

class Jobs extends Component {
  state = {
    profile: null,
    profileStatus: 'INITIAL',
    jobs: [],
    jobsStatus: 'INITIAL',
    searchInput: '',
    employmentTypes: [],
    salaryRange: '',
  }

  componentDidMount() {
    this.getProfileData()
    this.getJobsData()
  }

  getProfileData = async () => {
    this.setState({profileStatus: 'LOADING'})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/profile'
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const profile = {
        name: data.profile_details.name,
        shortBio: data.profile_details.short_bio,
        profileImageUrl: data.profile_details.profile_image_url,
      }
      this.setState({profile, profileStatus: 'SUCCESS'})
    } else {
      this.setState({profileStatus: 'FAILURE'})
    }
  }

  getJobsData = async () => {
    this.setState({jobsStatus: 'LOADING'})
    const {employmentTypes, salaryRange, searchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentTypes.join(
      ',',
    )}&minimum_package=${salaryRange}&search=${searchInput}`
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const jobs = data.jobs.map(each => ({
        id: each.id,
        title: each.title,
        rating: each.rating,
        location: each.location,
        employmentType: each.employment_type,
        packagePerAnnum: each.package_per_annum,
        jobDescription: each.job_description,
        companyLogoUrl: each.company_logo_url,
      }))
      this.setState({jobs, jobsStatus: 'SUCCESS'})
    } else {
      this.setState({jobsStatus: 'FAILURE'})
    }
  }

  onChangeSearchInput = event =>
    this.setState({searchInput: event.target.value})

  onClickSearch = () => this.getJobsData()

  onChangeEmploymentType = event => {
    const {employmentTypes} = this.state
    const {value, checked} = event.target
    if (checked) {
      this.setState(
        {employmentTypes: [...employmentTypes, value]},
        this.getJobsData,
      )
    } else {
      this.setState(
        {employmentTypes: employmentTypes.filter(each => each !== value)},
        this.getJobsData,
      )
    }
  }

  onChangeSalary = event => {
    this.setState({salaryRange: event.target.value}, this.getJobsData)
  }

  renderProfile = () => {
    const {profile, profileStatus} = this.state
    switch (profileStatus) {
      case 'LOADING':
        return (
          <div className="loader-container" data-testid="loader">
            <Loader type="ThreeDots" color="#ffffff" height={50} width={50} />
          </div>
        )
      case 'SUCCESS':
        return (
          <div className="profile-card">
            <img
              src={profile.profileImageUrl}
              alt="profile"
              className="profile-img"
            />
            <h1 className="profile-name">{profile.name}</h1>
            <p className="profile-bio">{profile.shortBio}</p>
          </div>
        )
      case 'FAILURE':
        return (
          <div className="profile-failure-card">
            <button
              type="button"
              onClick={this.getProfileData}
              className="retry-button"
            >
              Retry
            </button>
          </div>
        )
      default:
        return null
    }
  }

  renderNoJobsView = () => (
    <div className="no-jobs-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
      />
      <h1>No Jobs Found</h1>
      <p>We could not find any jobs. Try other filters</p>
    </div>
  )

  renderFailureView = () => (
    <div className="failure-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" onClick={this.getJobsData}>
        Retry
      </button>
    </div>
  )

  renderJobs = () => {
    const {jobs, jobsStatus} = this.state
    switch (jobsStatus) {
      case 'LOADING':
        return (
          <div className="loader-container" data-testid="loader">
            <Loader type="ThreeDots" color="#ffffff" height={50} width={50} />
          </div>
        )
      case 'SUCCESS':
        if (jobs.length === 0) {
          return this.renderNoJobsView()
        }
        return (
          <ul className="jobs-list">
            {jobs.map(job => (
              <li key={job.id} className="job-card">
                <Link to={`/jobs/${job.id}`} className="job-link">
                  <div className="job-details">
                    <img
                      src={job.companyLogoUrl}
                      alt="company logo"
                      className="company-logo"
                    />
                    <div className="job-header">
                      <h1 className="job-title">{job.title}</h1>
                      <div className="job-rating">
                        <AiFillStar className="star-icon" />
                        <p>{job.rating}</p>
                      </div>
                    </div>
                  </div>
                  <div className="job-details-bottom">
                    <div className="job-details-inside">
                      <div className="job-location">
                        <MdLocationOn className="job-icon" />
                        <p>{job.location}</p>
                      </div>
                      <div className="job-type">
                        <BsBriefcaseFill className="job-icon" />
                        <p>{job.employmentType}</p>
                      </div>
                    </div>
                    <p className="job-package">{job.packagePerAnnum}</p>
                  </div>
                  <hr />
                  <h3>Description</h3>
                  <p className="job-description">{job.jobDescription}</p>
                </Link>
              </li>
            ))}
          </ul>
        )
      case 'FAILURE':
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    const {searchInput} = this.state

    return (
      <div className="jobs-page">
        <Header />
        <div className="jobs-content">
          <div className="search-bar-small-screen">
            <input
              type="search"
              value={searchInput}
              onChange={this.onChangeSearchInput}
              className="search-input"
              placeholder="Search"
            />
            <button
              type="button"
              onClick={this.onClickSearch}
              data-testid="searchButton"
              className="search-button"
            >
              <FiSearch className="search-icon" />
            </button>
          </div>
          <div className="sidebar">
            {this.renderProfile()}
            <hr className="separator" />

            <h1 className="filter-heading">Type of Employment</h1>
            <ul className="employment-types">
              {employmentTypesList.map(each => (
                <li key={each.employmentTypeId}>
                  <input
                    type="checkbox"
                    id={each.employmentTypeId}
                    value={each.employmentTypeId}
                    onChange={this.onChangeEmploymentType}
                  />
                  <label htmlFor={each.employmentTypeId}>{each.label}</label>
                </li>
              ))}
            </ul>

            <hr className="separator" />

            <h1 className="filter-heading">Salary Range</h1>
            <ul className="salary-ranges">
              {salaryRangesList.map(each => (
                <li key={each.salaryRangeId}>
                  <input
                    type="radio"
                    id={each.salaryRangeId}
                    name="salary"
                    value={each.salaryRangeId}
                    onChange={this.onChangeSalary}
                  />
                  <label htmlFor={each.salaryRangeId}>{each.label}</label>
                </li>
              ))}
            </ul>
          </div>

          <div className="jobs-main">
            <div className="search-bar-large-screen">
              <input
                type="search"
                value={searchInput}
                onChange={this.onChangeSearchInput}
                className="search-input"
                placeholder="Search"
              />
              <button
                type="button"
                onClick={this.onClickSearch}
                data-testid="searchButton"
                className="search-button"
              >
                <FiSearch className="search-icon" />
              </button>
            </div>
            {this.renderJobs()}
          </div>
        </div>
      </div>
    )
  }
}

export default Jobs
