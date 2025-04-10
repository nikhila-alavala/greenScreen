import sqlite3
import os
from os.path import expanduser
from datetime import datetime, timedelta
import math 
from flask import Flask, jsonify
import json
from flask_cors import CORS


app = Flask(__name__)
CORS(app)

def query_database():
    knowledge_db = expanduser("~/Library/Application Support/Knowledge/knowledgeC.db")

    if not os.path.exists(knowledge_db):
        print(f"Could not find knowledgeC.db at {knowledge_db}.")
        exit(1)

    # Check if knowledgeC.db is readable
    if not os.access(knowledge_db, os.R_OK):
        print(f"The knowledgeC.db at {knowledge_db} is not readable. Please grant full disk access to the application running the script.")
        exit(1)

    # Get the current date and the beginning of today (midnight)
    now = datetime.now()
    start_of_today = datetime(now.year, now.month, now.day) - timedelta(days=14) ##from 7 days ago to right now (a week time span)
    start_timestamp = int(start_of_today.timestamp()) - 978307200 # Convert to Unix timestamp and subtract to convert to mac Timestamp.
    # print(start_timestamp)

    
    end_of_range = datetime(now.year, now.month, now.day)  - timedelta(days=7) # Midnight tonight (start of tomorrow)
    end_timestamp = int(end_of_range.timestamp()) - 978307200


    # Query to get screen time data for today
    with sqlite3.connect(knowledge_db) as con:
        cur = con.cursor()
        query = """
        SELECT
            ZOBJECT.ZVALUESTRING AS "app", 
            (ZOBJECT.ZENDDATE - ZOBJECT.ZSTARTDATE) AS "usage",
            (ZOBJECT.ZSTARTDATE + 978307200) as "start_time", 
            (ZOBJECT.ZENDDATE + 978307200) as "end_time",
            (ZOBJECT.ZCREATIONDATE + 978307200) as "created_at", 
            ZOBJECT.ZSECONDSFROMGMT AS "tz",
            ZSOURCE.ZDEVICEID AS "device_id",
            ZMODEL AS "device_model"
        FROM
            ZOBJECT 
            LEFT JOIN
            ZSTRUCTUREDMETADATA 
            ON ZOBJECT.ZSTRUCTUREDMETADATA = ZSTRUCTUREDMETADATA.Z_PK 
            LEFT JOIN
            ZSOURCE 
            ON ZOBJECT.ZSOURCE = ZSOURCE.Z_PK 
            LEFT JOIN
            ZSYNCPEER
            ON ZSOURCE.ZDEVICEID = ZSYNCPEER.ZDEVICEID
        WHERE
            ZSTREAMNAME = "/app/usage"
            AND ZSTARTDATE >= ? AND ZSTARTDATE < ? 
        ORDER BY
            ZSTARTDATE DESC
        """
        cur.execute(query, (start_timestamp, end_timestamp))
        return cur.fetchall()

def get_screentimeHelper():
    # Fetch the screen time data from the database
    data = query_database()
    screentime_data = {}

    # List of target apps and device model
    target_apps = ["com.burbn.instagram", "com.linkedin.LinkedIn", "com.facebook.Messenger", "com.atebits.Tweetie2", "com.zhiliaoapp.musically", "com.google.ios.youtube"]
    target_device_model = "iPhone14,7"  # iPhone 7

    # print(data)

    # Parse the fetched data
    for row in data:
        # if row[7] == target_device_model:
        #     print(row)
        app_name = row[0]
        usage = row[1] / 60  # Convert from seconds to minutes
        device_model = row[7]  # Device model is in the 8th column (index 7)

        # Only process data for the target apps and device model
        if app_name in target_apps and device_model != None: ## only iphone target device model will be not None
            screentime_data[app_name] = screentime_data.get(app_name, 0) + usage
    
    key_mapping = {
        'com.google.ios.youtube': 'YouTube',
        'com.burbn.instagram': 'Instagram',
        'com.zhiliaoapp.musically': 'TikTok', 
        "com.linkedin.LinkedIn": 'LinkedIn',
        "com.facebook.Messenger": 'Facebook', 
        "com.atebits.Tweetie2": 'Twitter',
    }

    #bundle id finder: https://offcornerdev.com/bundleid.html

    new_dict = {key_mapping.get(k, k): math.ceil(v/7) for k, v in screentime_data.items()}

    print(new_dict)
    return new_dict

def save_to_json(data):
    with open('../assets/last_week_data.json', 'w') as f:
        json.dump(data, f, indent=4)

if __name__ == '__main__':
    screen_time_data = get_screentimeHelper()
    save_to_json(screen_time_data)