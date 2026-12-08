/* 태그 프리셋 애드온: 태그 입력칸 클릭 시 등록된 태그 목록 열기
 * - 애드온 설정의 사이트 공통 태그(window.tagPresetList)
 * - 스킨 설정의 게시판별 태그(input#tags의 data-presets 속성)
 * 두 목록을 한 패널에 구분해서 보여준다. */
(function ($) {
  $(function () {
    var $input = $('input[name="tags"]').first();
    if (!$input.length || $('.tpa_box').length) return;

    function parse(src) {
      var out = [];
      $.each(String(src || '').split(/[,\n\r]+/), function (i, v) {
        v = $.trim(v);
        if (v && $.inArray(v, out) < 0) out.push(v);
      });
      return out;
    }

    var board = parse($input.attr('data-presets'));
    var site = $.grep(window.tagPresetList || [], function (v) {
      return $.inArray(v, board) < 0;
    });
    if (!board.length && !site.length) return;

    var $box = $('<div class="tpa_box" style="display:none"></div>');
    var $close = $('<button type="button" class="tpa_close">닫기</button>');

    function addGroup(label, tags) {
      if (!tags.length) return;
      var $group = $('<div class="tpa_group"></div>').appendTo($box);
      if (board.length && site.length) $('<span class="tpa_label"></span>').text(label).appendTo($group);
      var $list = $('<div class="tpa_list"></div>').appendTo($group);
      $.each(tags, function (i, tag) {
        $('<button type="button" class="tpa_item"></button>').attr('data-tag', tag).text(tag).appendTo($list);
      });
    }

    addGroup('이 게시판', board);
    addGroup('공통', site);
    $box.append($close);

    function getTags() {
      var tags = [];
      $.each($input.val().split(','), function (i, v) {
        v = $.trim(v);
        if (v) tags.push(v);
      });
      return tags;
    }

    function refresh() {
      var cur = getTags();
      $box.find('.tpa_item').each(function () {
        $(this).toggleClass('on', $.inArray($(this).attr('data-tag'), cur) > -1);
      });
    }

    $input.after($box);

    $box.on('mousedown', function (e) {
      e.preventDefault();
    });

    $box.on('click', '.tpa_item', function () {
      var tag = $(this).attr('data-tag');
      var cur = getTags();
      var idx = $.inArray(tag, cur);
      if (idx > -1) cur.splice(idx, 1);
      else cur.push(tag);
      $input.val(cur.join(', ')).trigger('change');
      refresh();
    });

    $close.on('click', function () {
      $box.hide();
    });

    $input.on('focus click', function () {
      refresh();
      $box.show();
    }).on('input keyup', refresh);

    $(document).on('mousedown touchstart', function (e) {
      if (!$(e.target).closest($input).length && !$(e.target).closest($box).length) $box.hide();
    });
  });
})(jQuery);
