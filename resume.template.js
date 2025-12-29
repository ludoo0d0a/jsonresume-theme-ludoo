export default `<!DOCTYPE html>
<html lang="{{resume.lang}}">
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8"/>
    <meta charset="utf-8"/>
    <meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1"/>
    <meta name="viewport" content="width=device-width, initial-scale=1"/>
    <title>{{resume.titles.maintitle}}{{resume.basics.name}}</title>
    <link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.4.1/css/bootstrap.min.css" rel="stylesheet"/>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.14.0/css/all.min.css" rel="stylesheet"/>
    <style type="text/css">
    {{{css}}}
    </style>
    <style type="text/css" media="print">
    {{{printcss}}}
    </style>
  </head>
  <body>
    <div class="container">
      <div class="row">
        <div class="col-xs-12">
          <div id="photo-header" class="text-center">
            <!-- PHOTO (AVATAR) -->
            {{#resume.photo}}
            <div id="photo">
              <img src="{{resume.photo}}" alt="avatar"/>
            </div>
            {{/resume.photo}}
            <div id="text-header" {{^resume.photo}}style="margin-top: 90px;"{{/resume.photo}}>
              <h1>{{resume.basics.name}}<br/>{{#resume.basics.label}}<span>{{resume.basics.label}}</span>{{/resume.basics.label}}</h1>
            </div>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-xs-12 col-sm-7">
          {{#resume.basics.summary}}
          <!-- ABOUT ME -->
          <div class="box me">
            <h2><i class="fas fa-user ico"></i> {{resume.titles.about}}</h2>
            <p>{{{resume.basics.summary}}}</p>
          </div>
          {{/resume.basics.summary}}
          {{#resume.workBool}}
          <!-- WORK EXPERIENCE -->
          <div class="box work">
            <h2><i class= "fas fa-suitcase ico"></i> {{resume.titles.work}}</h2>
            {{#resume.work}}
              <div class="job clearfix">
                <div class="row">
                  <div class="details">
                    <div class="where">
                      {{name}}
                      {{#location}}<div class="pull-right">{{location}}</div>{{/location}}
                    </div>
                    {{#description}}<div class="description">{{description}}</div>{{/description}}
                    {{#url}}
                    <div class="address">
                      <a href="{{url}}" target= "_blank"><i class="fas fa-globe ico"></i> {{url}}</a>
                    </div>
                    {{/url}}
                    <div class="year">{{startDateText}}  – {{endDateText}} <div class="pull-right">{{duration}}</div></div>
                  </div>
                </div>
                <div class="row">
                  <div class="job-details col-xs-11">
                    <div class="profession">{{position}}</div>
                    <div class="description">
                      {{summary}}
                      {{#boolHighlights}}
<!--                      <div class="highlights">{{titles.highlights}}</div>-->
                      <div class="highlight-skills">
                        {{#highlights}}
                        <span class="skill badge">{{{.}}}</span>
                        {{/highlights}}
                      </div>
                      {{/boolHighlights}}
                    </div>
                  </div>
                </div>
              </div>
            {{/resume.work}}
          </div>
          {{/resume.workBool}}
          {{#resume.awardsBool}}
          <!-- AWARDS -->
          <div class="box awards">
            <h2><i class="fas fa-certificate ico"></i> {{resume.titles.awards}}</h2>
            <ul id="awards" class="clearfix">
              {{#resume.awards}}
              <li>
                <div class="year pull-left">{{dateText}}</div>
                <div class="description pull-right">
                  <h3>{{awarder}}</h3>
                  <p><i class="fas fa-trophy ico"></i> {{title}}</p>
                  <p>{{summary}}</p>
                </div>
              </li>
              {{/resume.awards}}
            </ul>
          </div>
          {{/resume.awardsBool}}
          {{#resume.volunteerBool}}
          <!-- VOLUNTEER -->
          <div class="box volunteer ">
            <h2><i class= "fas fa-users ico"></i> {{resume.titles.volunteer}}</h2>
            {{#resume.volunteer}}
              <div class="job clearfix">
                <div class="row">
                  <div class="details">
                    <div class="where">{{organization}}</div>
                    {{#url}}
                    <div class="address">
                      <a href="{{url}}" target= "_blank"><i class="fas fa-globe ico"></i> {{url}}</a>
                    </div>
                    {{/url}}
                    <div class="year">{{startDateText}}  – {{endDateText}} </div>
                  </div>
                </div>
                <div class="row">
                  <div class="job-details col-xs-11">
                    <div class="profession">{{position}}</div>
                    <div class="description">
                      {{summary}}
                      {{#boolHighlights}}
                      <div class="highlights">{{resume.titles.highlights}}</div>
                      <ul class="list-group">
<!--                      <ul class="col-sm-offset-1 col-sm-12 clearfix">-->
                        {{#highlights}}
                        <li class="list-group-item">{{{.}}}</li>
<!--                            <span class="skill badge">{{{.}}}</span>-->
                        {{/highlights}}
                      </ul>
                      {{/boolHighlights}}
                    </div>
                  </div>
                </div>
              </div>
            {{/resume.volunteer}}
          </div>
          {{/resume.volunteerBool}}
          {{#resume.projectsBool}}
          <!-- PROJECTS -->
          <div class="box projects">
            <h2><i class= "fas fa-code-branch ico"></i> {{resume.titles.projects}}</h2>
            <ul class="list-group">
              {{#resume.projects}}
              <li class="list-group-item">
                <span style="font-weight:bold">
                  {{#url}}
                  <a href="{{url}}">{{name}}</a>
                  {{/url}}
                  {{^url}}{{name}}{{/url}}
                </span>: {{description}}
              </li>
              {{/resume.projects}}
            </ul>
          </div>
          {{/resume.projectsBool}}
        </div>
        <div class="col-xs-12 col-sm-5">
          <!-- CONTACT -->
          <div class="box contact clearfix">
            <h2><i class="fas fa-address-book ico"></i> {{resume.titles.contact}}</h2>
            {{#resume.basics.location}}
            <div class="contact-item location">
              <div class="icon pull-left text-center"><span class="fas fa-map-marker fa-fw"></span></div>
              {{#resume.basics.location.address}}<div class="title pull-right">{{resume.basics.location.address}}</div>{{/resume.basics.location.address}}
              <div class="title {{^resume.basics.location.address}}only {{/resume.basics.location.address}} pull-right">{{resume.basics.location.city}}{{#resume.basics.location.region}}, {{resume.basics.location.region}}{{/resume.basics.location.region}}{{#resume.basics.location.postalCode}} {{resume.basics.location.postalCode}}{{/resume.basics.location.postalCode}}{{#resume.basics.location.countryCode}} {{resume.basics.location.countryCode}}{{/resume.basics.location.countryCode}}</div>
            </div>
            {{/resume.basics.location}}
            {{#resume.basics.phone}}
            <div class="contact-item phone">
              <div class="icon pull-left text-center"><span class="fas fa-phone fa-fw"></span></div>
              <div class="title only pull-right">{{resume.basics.phone}}</div>
            </div>
            {{/resume.basics.phone}}
            {{#resume.basics.email}}
            <div class="contact-item email">
              <div class="icon pull-left text-center"><span class="fas fa-envelope fa-fw"></span></div>
              <div class="title only pull-right"><a href="mailto:{{resume.basics.email}}" target="_blank">{{resume.basics.email}}</a></div>
            </div>
            {{/resume.basics.email}}
            {{#resume.basics.url}}
            <div class="contact-item url">
              <div class="icon pull-left text-center"><span class="fas fa-globe fa-fw"></span></div>
              <div class="title only pull-right"><a href="{{resume.basics.url}}" target="_blank">{{resume.basics.url}}</a></div>
            </div>
            {{/resume.basics.url}}
            {{#resume.basics.profiles}}
            <div class="contact-item profile">
              <div class="icon pull-left text-center"><span class="{{iconClass}} fa-fw"></span></div>
              <div class="title pull-right">{{text}}</div>
              <div class="description pull-right"><a href="{{url}}" target="_blank">{{#username}}{{username}}{{/username}}{{^username}}{{url}}{{/username}}</a></div>
            </div>
            {{/resume.basics.profiles}}
            {{#resume.basics.links}}
            <div class="contact-item link">
              <div class="icon pull-left text-center"><span class="{{iconClass}} fa-fw"></span></div>
              <div class="title only pull-right"><a href="{{url}}" target="_blank">{{text}}</a></div>
            </div>
            {{/resume.basics.links}}

            {{#resume.basics.translationsBool}}
            <div class="contact-item translations">
              <div class="icon pull-left text-center"><span class="fa fa-language fa-fw"></span></div>
              <div class="title only pull-right">
                {{#resume.basics.translations}}
                <a class="translation" aria-label="{{arialabel}}" title="{{arialabel}}" href="{{url}}" target="_blank">{{text}}</a>
                {{/resume.basics.translations}}
              </div>
            </div>
            {{/resume.basics.translationsBool}}
          </div>
          {{#resume.educationBool}}
          <!-- EDUCATION -->
          <div class="box education">
            <h2><i class="fas fa-university ico"></i> {{resume.titles.education}}</h2>
            <ul id="education" class="clearfix">
              {{#resume.education}}
              <li>
                <div class="year pull-left">{{dateText}}</div>
                <div class="description pull-right">
                  <h3>{{institution}}</h3>
                  <div class="where">{{organization}}</div>
                  {{#url}}
                  <div class="address">
                    <a href="{{url}}" target= "_blank"><i class="fas fa-globe ico"></i> {{url}}</a>
                  </div>
                  {{/url}}
                  {{#studyType}}<p><i class= "fas fa-graduation-cap ico"></i> {{studyType}}</p>{{/studyType}}
                  <p>{{area}}</p>
                  {{#score}}
                  <p>
                    Grade: {{score}}
                  </p>
                  {{/score}}
                  {{#educationCourses}}
                    <div>Courses</div>
                    <ul class="list-group">
                      {{#courses}}
                      <li class="list-group-item">{{{.}}}</li>
                      {{/courses}}
                    </ul>
                  {{/educationCourses}}
                </div>
              </li>
              {{/resume.education}}
            </ul>
          </div>
          {{/resume.educationBool}}
          {{#resume.skillsBool}}
          <!-- SKILLS -->
          <div class="box skills">
            <h2><i class="fas fa-tasks ico"></i> {{resume.titles.skills}}</h2>
            {{#resume.skills}}
            <div class="skills clearfix">
              <div class="item-skills">
                  {{name}}
                  {{#level}}<span class="skill-level">{{level}}</span>{{/level}}
              </div>
              <div class="col-sm-offset-1 col-sm-12 clearfix">
                {{#keywords}}
                <span class= "skill badge">{{{.}}}</span>
                {{/keywords}}
              </div>
            </div>
            {{/resume.skills}}
          </div>
          {{/resume.skillsBool}}
          {{#resume.publicationsBool}}
          <!-- PUBLICATIONS -->
          <div class="box publications">
            <h2><i class="fas fa-book ico"></i> {{resume.titles.publications}}</h2>
            {{#resume.publications}}
            <div class="publication panel panel-default">
              <div class="panel-heading">
                <div class="name panel-title">{{name}}</div>
              </div>
              <div class="panel-body">
                {{#publisher}}
                <div class="publisher"><i class= "fas fa-bookmark ico"></i> {{publisher}}</div>
                {{/publisher}}
                <div class="year">{{dateText}}</div>
                {{#url}}
                <div class="address">
                  <a href="{{url}}" target= "_blank"><i class="fas fa-globe ico"></i> {{url}}</a>
                </div>
                {{/url}}
                {{#summary}}
                <p>{{summary}}</p>
                {{/summary}}
              </div>
            </div>
            {{/resume.publications}}
          </div>
          {{/resume.publicationsBool}}
          {{#resume.languagesBool}}
          <!-- LANGUAGES -->
          <div class="box languages">
            <h2><i class="fas fa-language ico"></i> {{resume.titles.languages}}</h2>
            <ul class="list-group">
              {{#resume.languages}}
              <li class=" list-group-item">{{language}}<span class="skill badge pull-right">{{fluency}}</span></li>
              {{/resume.languages}}
            </ul>
          </div>
          {{/resume.languagesBool}}
          {{#resume.interestsBool}}
          <!-- HOBBIES -->
          <div class="box hobbies">
            <h2><i class="fas fa-heart ico"></i> {{resume.titles.interests}}</h2>
            {{#resume.interests}}
            <div class="interests clearfix">
              <div class="item-interests">
                  {{name}}
              </div>
              <div class="col-sm-12 clearfix">
                {{#keywords}}
                <span class= "interest badge">{{{.}}}</span>
                {{/keywords}}
              </div>
            </div>
            {{/resume.interests}}
          </div>
          {{/resume.interestsBool}}
          {{#resume.referencesBool}}
          <div class="box references">
            <h2><i class= "fas fa-check-square ico"></i> {{resume.titles.references}}</h2>
            {{#resume.references}}
            <blockquote>
              <div>{{{reference}}}</div>
              <footer>
                {{#url}}<a href="{{url}}" target= "_blank">{{name}}</a>{{/url}}
                {{^url}}{{name}}{{/url}}
              </footer>
            </blockquote><br/>
            {{/resume.references}}
          </div>
          {{/resume.referencesBool}}
        </div>
      </div>
    </div>
  </body>
</html>`
