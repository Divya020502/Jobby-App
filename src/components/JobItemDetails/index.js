import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import {AiFillStar} from 'react-icons/ai'
import {BiLinkExternal} from 'react-icons/bi'
import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import './index.css'

class JobItemDetails extends Component {
  state = {
    jobDetails: null,
    similarJobs: [],
    apiStatus: 'INITIAL',
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({apiStatus: 'LOADING'})
    const {match} = this.props
    const {id} = match.params
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }

    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const jobDetails = {
        id: data.job_details.id,
        title: data.job_details.title,
        companyLogoUrl: data.job_details.company_logo_url,
        rating: data.job_details.rating,
        location: data.job_details.location,
        employmentType: data.job_details.employment_type,
        packagePerAnnum: data.job_details.package_per_annum,
        jobDescription: data.job_details.job_description,
        skills: data.job_details.skills,
        lifeAtCompany: data.job_details.life_at_company,
        companyWebsiteUrl: data.job_details.company_website_url,
      }
      const similarJobs = data.similar_jobs.map(each => ({
        id: each.id,
        title: each.title,
        rating: each.rating,
        location: each.location,
        employmentType: each.employment_type,
        packagePerAnnum: each.package_per_annum,
        companyLogoUrl: each.company_logo_url,
        jobDescription: each.job_description,
      }))
      this.setState({jobDetails, similarJobs, apiStatus: 'SUCCESS'})
    } else {
      this.setState({apiStatus: 'FAILURE'})
    }
  }

  renderLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height={50} width={50} />
    </div>
  )

  renderFailure = () => (
    <div className="failure-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-img"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button
        type="button"
        onClick={this.getJobDetails}
        className="retry-button"
      >
        Retry
      </button>
    </div>
  )

  renderJobDetails = () => {
    const {jobDetails, similarJobs} = this.state
    const {
      title,
      companyLogoUrl,
      rating,
      location,
      employmentType,
      packagePerAnnum,
      jobDescription,
      skills,
      lifeAtCompany,
      companyWebsiteUrl,
    } = jobDetails

    return (
      <>
        <Header />
        <div className="job-details-container">
          <div className="job-main">
            <div className="job-details">
              <img
                src={companyLogoUrl}
                alt="job details company logo"
                className="company-logo"
              />
              <div className="job-header">
                <h1 className="job-title">{title}</h1>
                <div className="job-rating">
                  <AiFillStar className="star-icon" />
                  <p>{rating}</p>
                </div>
              </div>
            </div>
            <div className="job-details-bottom">
              <div className="job-details-inside">
                <div className="job-location">
                  <MdLocationOn className="job-icon" />
                  <p>{location}</p>
                </div>
                <div className="job-type">
                  <BsBriefcaseFill className="job-icon" />
                  <p>{employmentType}</p>
                </div>
              </div>
              <p className="job-package">{packagePerAnnum}</p>
            </div>
            <hr />
            <div className="job-company-link">
              <div>
                <h3>Description</h3>
              </div>
              <div>
                <a
                  href={companyWebsiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="visit-button"
                >
                  Visit <BiLinkExternal className="visit-icon" />
                </a>
              </div>
            </div>
            <p className="job-description">{jobDescription}</p>

            <div className="skills-section">
              <h1 className="section-heading">Skills</h1>
              <ul className="skills-list">
                {skills.map(skill => (
                  <li key={skill.name} className="skill-item">
                    <img
                      src={skill.image_url}
                      alt={skill.name}
                      className="skill-img"
                    />
                    <p>{skill.name}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="life-at-company-section">
              <div>
                <h1 className="section-heading">Life at Company</h1>
                <p>{lifeAtCompany.description}</p>
              </div>
              <img
                src={lifeAtCompany.image_url}
                alt="life at company"
                className="life-image"
              />
            </div>
          </div>

          <div className="similar-jobs-section">
            <h1 className="section-heading">Similar Jobs</h1>
            <ul className="similar-jobs-list">
              {similarJobs.map(job => (
                <li key={job.id} className="similar-job-card">
                  <div className="job-details">
                    <img
                      src={job.companyLogoUrl}
                      alt="similar job company logo"
                      className="company-logo"
                    />
                    <div className="job-header">
                      <h2 className="job-title">{job.title}</h2>
                      <div className="job-rating">
                        <AiFillStar className="star-icon" />
                        <p>{job.rating}</p>
                      </div>
                    </div>
                  </div>
                  <h3>Description</h3>
                  <p>{job.jobDescription}</p>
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
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </>
    )
  }

  render() {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case 'LOADING':
        return this.renderLoading()
      case 'SUCCESS':
        return this.renderJobDetails()
      case 'FAILURE':
        return this.renderFailure()
      default:
        return null
    }
  }
}

export default JobItemDetails
