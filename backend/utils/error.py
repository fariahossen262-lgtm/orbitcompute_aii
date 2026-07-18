from flask import jsonify

def bad_request(message):

    return jsonify({
        "success": False,
        "message": message
    }), 400