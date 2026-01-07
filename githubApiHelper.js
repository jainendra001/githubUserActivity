const eventFormatters={
  PushEvent:function(event){
    const commits = getCommits(event);
    if (commits && commits.length > 0) {
      return (
        "- Pushed " +
        commits.length +
        " commits to " +
        event.repo.name
      );
    } else {
      return "- Pushed commits to " + event.repo.name;
    }
  },
  IssuesEvent:function(event){
    return "- Opened an issue in " + event.repo.name;
  },
  WatchEvent:function(event){
    return "- Starred " + event.repo.name;
  }
};

function getCommits(event) {
  if (!event.payload) {
    return null;
  }

  if (!event.payload.commits) {
    return null;
  }

  return event.payload.commits;
}

function formatEvent(event) {
  const formatter = eventFormatters[event.type];

  if (!formatter) {
    return null;
  }

  return formatter(event);
}

module.exports={
  formatEvent
}