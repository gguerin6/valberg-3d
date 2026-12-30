JSON.stringify([...new Set((window.EE||[]).map(e=>e.replace(/\s+/g,' ').slice(0,900)))].slice(0,8))
